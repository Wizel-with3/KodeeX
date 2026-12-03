"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const PRODUCTS_PATH = path.join(ROOT, "RDS", "products.json");
const SERVER_PATH = path.resolve(__filename);
const MAX_BODY_BYTES = 14 * 1024 * 1024;
const MAX_RECEIPT_BYTES = 10 * 1024 * 1024;
const ORDER_RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_ORDERS_PER_WINDOW = 5;
const PORT = Number.parseInt(process.env.PORT || "3000", 10);
const HOST = process.env.HOST || "127.0.0.1";
const orderRequestsByIp = new Map();
const MIME_TYPES = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".ttf", "font/ttf"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".webp", "image/webp"]
]);

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(data));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let byteCount = 0;
    let tooLarge = false;

    request.on("data", (chunk) => {
      if (tooLarge) return;
      byteCount += chunk.length;
      if (byteCount > MAX_BODY_BYTES) {
        tooLarge = true;
        reject(Object.assign(new Error("Request body is too large."), { statusCode: 413 }));
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      if (tooLarge) return;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON."), { statusCode: 400 }));
      }
    });
    request.on("error", reject);
  });
}

function textField(value, label, maxLength) {
  if (typeof value !== "string") {
    throw Object.assign(new Error(`${label} is required.`), { statusCode: 400 });
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) {
    throw Object.assign(new Error(`${label} must be between 1 and ${maxLength} characters.`), { statusCode: 400 });
  }
  return trimmed;
}

function validateReceipt(receipt) {
  if (!receipt || typeof receipt !== "object" || typeof receipt.data !== "string") {
    throw Object.assign(new Error("A payment receipt image is required."), { statusCode: 400 });
  }

  const mimeType = receipt.mimeType;
  if (mimeType !== "image/jpeg" && mimeType !== "image/png") {
    throw Object.assign(new Error("Receipt must be a JPG or PNG image."), { statusCode: 400 });
  }
  if (
    receipt.data.length === 0 ||
    receipt.data.length > Math.ceil(MAX_RECEIPT_BYTES / 3) * 4 ||
    !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(receipt.data)
  ) {
    throw Object.assign(new Error("Receipt image data is invalid or too large."), { statusCode: 400 });
  }

  const buffer = Buffer.from(receipt.data, "base64");
  if (buffer.length === 0 || buffer.length > MAX_RECEIPT_BYTES) {
    throw Object.assign(new Error("Receipt image must not exceed 10 MB."), { statusCode: 400 });
  }

  const isPng = buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isJpeg = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if ((mimeType === "image/png" && !isPng) || (mimeType === "image/jpeg" && !isJpeg)) {
    throw Object.assign(new Error("Receipt file contents do not match its image type."), { statusCode: 400 });
  }

  return { buffer, mimeType };
}

function validateOrder(body, productsById) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw Object.assign(new Error("Order data is invalid."), { statusCode: 400 });
  }

  const senderName = textField(body.senderName, "Sender name", 120);
  const senderPhone = textField(body.senderPhone, "Sender phone", 40);
  const recipientName = textField(body.recipientName, "Recipient name", 120);
  const recipientPhone = textField(body.recipientPhone, "Recipient phone", 40);
  const address = textField(body.address, "Delivery address", 1000);
  const note = body.note === undefined ? "" : body.note;
  if (typeof note !== "string" || note.trim().length > 1000) {
    throw Object.assign(new Error("Note must not exceed 1000 characters."), { statusCode: 400 });
  }

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 30) {
    throw Object.assign(new Error("Order must contain between 1 and 30 products."), { statusCode: 400 });
  }

  const quantities = new Map();
  for (const item of body.items) {
    if (
      !item ||
      typeof item.id !== "string" ||
      !productsById.has(item.id) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 99
    ) {
      throw Object.assign(new Error("Order contains an invalid product or quantity."), { statusCode: 400 });
    }
    quantities.set(item.id, (quantities.get(item.id) || 0) + item.quantity);
    if (quantities.get(item.id) > 99) {
      throw Object.assign(new Error("Product quantity cannot exceed 99."), { statusCode: 400 });
    }
  }

  const items = [...quantities].map(([id, quantity]) => {
    const product = productsById.get(id);
    return { id, name: product.name, price: product.price, quantity };
  });
  const totalCents = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  const total = totalCents / 100;

  return {
    senderName,
    senderPhone,
    recipientName,
    recipientPhone,
    address,
    note,
    items,
    total,
    receipt: validateReceipt(body.receipt)
  };
}

async function telegramRequest(method, payload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    throw Object.assign(new Error("Order notifications are not configured on the server."), { statusCode: 503 });
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    body: payload
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result || result.ok !== true) {
    console.error(`Telegram ${method} request failed with status ${response.status}.`);
    throw Object.assign(new Error("Could not deliver the order to the admin team."), { statusCode: 502 });
  }
}

async function sendOrder(order) {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const orderId = `RDS-${randomUUID().slice(0, 8).toUpperCase()}`;
  const productLines = order.items.map((item) =>
    `- ${item.name} | $${item.price.toFixed(2)} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
  );
  const message = [
    `Reborn order request ${orderId}`,
    `Sender: ${order.senderName}`,
    `Sender phone: ${order.senderPhone}`,
    `Recipient: ${order.recipientName}`,
    `Recipient phone: ${order.recipientPhone}`,
    `Address: ${order.address}`,
    "",
    "Items:",
    ...productLines,
    "",
    `Total: $${order.total.toFixed(2)}`,
    `Note: ${order.note || "-"}`,
    "Payment receipt image attached."
  ].join("\n");

  await telegramRequest("sendMessage", JSON.stringify({
    chat_id: chatId,
    text: message
  }));

  const formData = new FormData();
  formData.append("chat_id", chatId);
  formData.append("caption", `Payment receipt for ${orderId}`);
  formData.append(
    "photo",
    new Blob([order.receipt.buffer], { type: order.receipt.mimeType }),
    order.receipt.mimeType === "image/png" ? "receipt.png" : "receipt.jpg"
  );
  await telegramRequest("sendPhoto", formData);

  return orderId;
}

function getProducts() {
  const products = JSON.parse(fs.readFileSync(PRODUCTS_PATH, "utf8"));
  if (!Array.isArray(products) || products.length === 0) {
    throw new Error("The RDS product catalog is missing or invalid.");
  }
  return products;
}

function allowOrderFromIp(ipAddress) {
  const now = Date.now();
  const recentRequests = (orderRequestsByIp.get(ipAddress) || [])
    .filter((timestamp) => now - timestamp < ORDER_RATE_WINDOW_MS);
  if (recentRequests.length >= MAX_ORDERS_PER_WINDOW) {
    orderRequestsByIp.set(ipAddress, recentRequests);
    return false;
  }
  recentRequests.push(now);
  orderRequestsByIp.set(ipAddress, recentRequests);
  return true;
}

function isPrivatePath(relativePath) {
  const parts = relativePath.split(path.sep);
  return parts.some((part) =>
    part.startsWith(".") ||
    part === "node_modules" ||
    ["sever.js", "rds-sever.js"].includes(part.toLowerCase())
  );
}

async function serveStatic(request, response, pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    sendJson(response, 400, { error: "Invalid URL path." });
    return;
  }

  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^[/\\]+/, "");
  const filePath = path.resolve(ROOT, relativePath);
  if (
    (filePath !== ROOT && !filePath.startsWith(`${ROOT}${path.sep}`)) ||
    filePath === SERVER_PATH ||
    isPrivatePath(path.relative(ROOT, filePath))
  ) {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  let resolvedPath = filePath;
  try {
    const stat = await fs.promises.stat(resolvedPath);
    if (stat.isDirectory()) resolvedPath = path.join(resolvedPath, "index.html");
    const fileStat = await fs.promises.stat(resolvedPath);
    if (!fileStat.isFile()) throw new Error("Not a file.");
  } catch {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  const contentType = MIME_TYPES.get(path.extname(resolvedPath).toLowerCase());
  if (!contentType) {
    sendJson(response, 404, { error: "Not found." });
    return;
  }
  response.writeHead(200, {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-cache"
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  fs.createReadStream(resolvedPath).pipe(response);
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  if (requestUrl.pathname === "/api/health" && request.method === "GET") {
    sendJson(response, 200, { ok: true });
    return;
  }

  if (requestUrl.pathname === "/api/products" && request.method === "GET") {
    try {
      sendJson(response, 200, getProducts());
    } catch (error) {
      console.error("Could not read the RDS catalog.", error);
      sendJson(response, 500, { error: "The product catalog is unavailable." });
    }
    return;
  }

  if (requestUrl.pathname === "/api/orders") {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      sendJson(response, 405, { error: "Method not allowed." });
      return;
    }

    try {
      if (!allowOrderFromIp(request.socket.remoteAddress || "unknown")) {
        sendJson(response, 429, { error: "Too many order attempts. Please try again later." });
        return;
      }
      if (!request.headers["content-type"]?.startsWith("application/json")) {
        sendJson(response, 415, { error: "Content-Type must be application/json." });
        return;
      }
      const body = await readJsonBody(request);
      const productsById = new Map(getProducts().map((product) => [product.id, product]));
      const order = validateOrder(body, productsById);
      const orderId = await sendOrder(order);
      sendJson(response, 201, { ok: true, orderId, total: order.total });
    } catch (error) {
      const statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
      if (statusCode === 500) console.error("RDS order submission failed.", error);
      if (!response.headersSent && !response.destroyed) {
        sendJson(response, statusCode, {
          error: statusCode === 500 ? "Could not process the order." : error.message
        });
      }
    }
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }
  await serveStatic(request, response, requestUrl.pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`RDS backend listening at http://${HOST}:${PORT}`);
});

server.on("error", (error) => {
  console.error("Could not start the RDS backend.", error);
  process.exitCode = 1;
});