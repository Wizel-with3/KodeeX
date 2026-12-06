"use strict";

const catalog = [
  { id: "canva", name: "Canva Pro", category: "design", categoryName: "Design & video", price: 7.99, priceList: [{ label: "Canva Business, 1 year (full warranty)", amount: 35000 }], image: "canva.webp", description: "Design social posts, presentations, and polished visuals.", tag: "DESIGN" },
  { id: "capcut", name: "CapCut Pro", category: "design", categoryName: "Design & video", price: 6.99, image: "capcut.webp", description: "Edit short-form videos with a versatile creator toolkit.", tag: "VIDEO" },
  { id: "alight-motion", name: "Alight Motion", category: "design", categoryName: "Design & video", price: 4.99, image: "alight_motion.webp", description: "Make motion graphics, animated designs, and mobile videos.", tag: "MOTION DESIGN" },
  { id: "chatgpt", name: "ChatGPT Plus", category: "ai", categoryName: "AI & writing", price: 19.99, priceList: [{ label: "Share", amount: 30000 }, { label: "Private (no warranty)", amount: 65000 }, { label: "Private (full warranty)", amount: 115000 }, { label: "Own Mail", amount: 135000 }], image: "chatgpt.webp", description: "An AI assistant for writing, research, and everyday ideas.", tag: "AI ASSISTANT" },
  { id: "duolingo", name: "Duolingo Super", category: "learning", categoryName: "Learning", price: 9.99, image: "duolingo.webp", description: "Build a daily language-learning habit at your own pace.", tag: "LANGUAGES" },
  { id: "coursera", name: "Coursera Plus", category: "learning", categoryName: "Learning", price: 59.99, image: "coursera.webp", description: "Explore online courses and professional learning paths.", tag: "ONLINE LEARNING" },
  { id: "elsa-speak", name: "ELSA Speak Premium", category: "learning", categoryName: "Learning", price: 11.99, image: "elsaspeak.webp", description: "Practice English pronunciation with guided speaking lessons.", tag: "LANGUAGES" },
  { id: "edx", name: "edX Learning Pass", category: "learning", categoryName: "Learning", price: 29.99, image: "edx.webp", description: "Explore online courses and new subjects from anywhere.", tag: "ONLINE LEARNING" },
  { id: "express-vpn", name: "ExpressVPN", category: "privacy", categoryName: "Privacy", price: 12.99, image: "express_vpn.webp", description: "A VPN service for private browsing across your devices.", tag: "VPN" },
  { id: "happ-vpn", name: "Happ VPN", category: "privacy", categoryName: "Privacy", price: 5.99, image: "happ_vpn.webp", description: "A VPN app listing for private browsing on your devices.", tag: "VPN" },
  { id: "figma", name: "Figma Professional", category: "design", categoryName: "Design & video", price: 15, priceList: [{ label: "2-year plan (1 year full warranty)", amount: 48500 }], image: "figma.webp", description: "Design and collaborate on interface projects together.", tag: "DESIGN" },
  { id: "gemini", name: "Google Gemini Advanced", category: "ai", categoryName: "AI & writing", price: 19.99, priceList: [{ label: "1 month", amount: 15000 }, { label: "3 months", amount: 25000 }, { label: "6 months", amount: 44000 }, { label: "1 year", amount: 65000 }, { label: "18 months (Family Manager account)", amount: 95000 }], image: "gemini.webp", description: "Explore an AI assistant for creative and productivity tasks.", tag: "AI ASSISTANT" },
  { id: "leonardo-ai", name: "Leonardo AI", category: "ai", categoryName: "AI & writing", price: 12, priceList: [{ label: "Essential, 1 month (full warranty)", amount: 16500 }], image: "leonardo_ai.webp", description: "Generate and refine visual ideas with creative AI tools.", tag: "GENERATIVE AI" },
  { id: "meitu", name: "Meitu VIP", category: "design", categoryName: "Design & video", price: 6.99, image: "meitu.webp", description: "Edit photos and videos with creative tools and effects.", tag: "PHOTO & VIDEO" },
  { id: "muse-ai", name: "Muse AI", category: "ai", categoryName: "AI & writing", price: 9.99, priceList: [{ label: "1 billion tokens (no warranty)", amount: 25000 }], image: "muse_ai.webp", description: "A creative AI workspace for inspiration and idea-making.", tag: "GENERATIVE AI" },
  { id: "quillbot", name: "QuillBot Premium", category: "ai", categoryName: "AI & writing", price: 9.95, image: "quillbot.webp", description: "Writing and editing tools to help refine your words.", tag: "WRITING" },
  { id: "netflix", name: "Netflix", category: "entertainment", categoryName: "Entertainment", price: 15.49, priceList: [{ label: "Share plan (1 device)", amount: 20000 }, { label: "Own profile (private, 2 devices)", amount: 35000 }], image: "netflix.webp", description: "Browse a world of series, films, and entertainment.", tag: "STREAMING" },
  { id: "nordvpn", name: "NordVPN", category: "privacy", categoryName: "Privacy", price: 11.99, priceList: [{ label: "3-month coupon", amount: 25500 }], image: "nordvpn.webp", description: "A VPN service with tools for everyday online privacy.", tag: "VPN" },
  { id: "office365", name: "Microsoft 365 Personal", category: "productivity", categoryName: "Productivity", price: 9.99, image: "office365.webp", description: "A familiar suite for documents, spreadsheets, and work.", tag: "WORK & STUDY" },
  { id: "vs-code-kit", name: "VS Code Starter Kit", category: "development", categoryName: "Developer tools", price: 12, priceUnit: " / one-time", image: "vs_code.webp", description: "A sample digital bundle of editor settings, shortcuts, and project-start templates.", tag: "CODE STARTER", badge: "SAMPLE DOWNLOAD" },
  { id: "github-copilot", name: "GitHub Copilot", category: "development", categoryName: "Developer tools", price: 10, image: "github_copilot.webp", description: "AI coding assistance for completing code and exploring ideas.", tag: "AI CODING" },
  { id: "snapchat", name: "Snapchat+", category: "social", categoryName: "Social", price: 3.99, priceList: [{ label: "1 month", amount: 28500 }, { label: "3 months", amount: 52000 }, { label: "6 months (full warranty)", amount: 113000 }], image: "snapchat.webp", description: "Extra features for connecting and sharing on Snapchat.", tag: "SOCIAL" },
  { id: "spotify", name: "Spotify Premium", category: "entertainment", categoryName: "Entertainment", price: 11.99, image: "spotify.webp", description: "Listen to music and podcasts across your favorite devices.", tag: "MUSIC" },
  { id: "surfshark", name: "Surfshark One", category: "privacy", categoryName: "Privacy", price: 8.29, priceList: [{ label: "2-month plan (full warranty)", amount: 22000 }], image: "surfshark.webp", description: "A VPN service with additional online security features.", tag: "VPN" },
  { id: "super-grok", name: "SuperGrok", category: "ai", categoryName: "AI & writing", price: 30, image: "super_grok_ai.webp", description: "Explore an AI assistant for questions, research, and ideas.", tag: "AI ASSISTANT" },
  { id: "telegram", name: "Telegram Premium", category: "social", categoryName: "Social", price: 4.99, image: "telegram.webp", description: "Extra messaging features for chats and communities.", tag: "MESSAGING" },
  { id: "viber", name: "Viber Plus", category: "social", categoryName: "Social", price: 2.99, image: "viber.webp", description: "Explore extra features for calls, chats, and communities.", tag: "MESSAGING" },
  { id: "zoom", name: "Zoom Workplace Pro", category: "productivity", categoryName: "Productivity", price: 15.99, priceList: [{ label: "1 month (owner plan)", amount: 30000 }, { label: "4 months (owner plan)", amount: 110000 }], image: "zoom.webp", description: "Video meetings and collaboration for work or study.", tag: "MEETINGS" },
  { id: "youtube", name: "YouTube Premium", category: "entertainment", categoryName: "Entertainment", price: 13.99, image: "youtube.webp", description: "Enjoy videos, music, and creator content across devices.", tag: "VIDEO" }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = catalog;
}

if (typeof window !== "undefined") {
  window.RDS_PRODUCTS = catalog;
}
