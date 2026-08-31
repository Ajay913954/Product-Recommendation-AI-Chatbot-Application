# 🛍️ Product Recommendation AI Chatbot Application

A smart AI-powered product recommendation chatbot built with **React + Vite**. Select a product category, choose your budget, and get instant product suggestions with links.

## 🚀 Live Demo

🔗 **[https://product-recommendation-ai-chatbot-a.vercel.app](https://product-recommendation-ai-chatbot-a.vercel.app)**

---

## ✨ Features

- 🤖 **AI Chatbot Interface** — Conversational UI with user & bot avatars
- 🛒 **5 Product Categories** — Jeans, T-Shirt, Smartphone, Laptop, Headphones
- 💰 **Budget-based Filtering** — Select a budget range to get tailored recommendations
- 👍👎 **Thumbs Up / Down Feedback** — Rate individual AI responses
- ⭐ **Star Rating System** — Rate responses from 1 to 5 stars
- 💬 **Feedback Modal** — Add detailed written feedback with star rating
- 💾 **Save Conversations** — Save and revisit past chat sessions
- 📜 **Previous Suggestions** — Browse all saved conversations with star filter
- 🌙 **Dark / Light Mode** — Full theme toggle with persistence
- 📱 **Responsive Design** — Mobile-friendly with slide-in sidebar
- 💾 **LocalStorage Persistence** — Chats, theme, and ratings survive page reload

---

## 🧱 Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| Lucide React | Icon Library |
| Vanilla CSS | Styling & Theming |
| LocalStorage | Client-side Persistence |
| Vercel | Deployment |

---

## 📂 Project Structure

```
src/
├── aiData/
│   ├── sampleData.json          # Category → Budget prompt mapping
│   └── sampleProductData.json   # Budget range → Product suggestions
├── assets/
│   ├── bot.png                  # AI bot avatar
│   ├── person.png               # User avatar
│   ├── edit.png                 # Feedback modal icon
│   └── newchat.png              # New chat icon
├── components/
│   ├── ChatWindow.jsx           # Main chat area + suggestion cards
│   ├── ChatMessage.jsx          # Individual message card
│   ├── Sidebar.jsx              # Navigation sidebar
│   ├── PastConversations.jsx    # Saved conversations view
│   ├── FeedbackModal.jsx        # Feedback popup modal
│   └── StarRating.jsx           # Reusable star rating component
├── App.jsx                      # Root component + state management
├── App.css                      # Component styles
└── index.css                    # Global styles + CSS theme variables
```

---

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Ajay913954/Product-Recommendation-AI-Chatbot-Application.git

# Navigate to project directory
cd Product-Recommendation-AI-Chatbot-Application

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 💬 How It Works

1. **Select a category** from the suggestion cards (e.g., *Jeans*)
2. The bot asks for your **budget range**
3. **Type or select a budget** (e.g., `500 - 1000`)
4. Get **product recommendations** with brand names and links
5. **Rate the response** using thumbs up/down or star rating
6. **Save the chat** for later reference
7. View all past chats in **Previous Suggestions** with star filtering

---

## 🌐 Deployment

Deployed on **Vercel**:  
🔗 [https://product-recommendation-ai-chatbot-a.vercel.app](https://product-recommendation-ai-chatbot-a.vercel.app)

---

## 👨‍💻 Author

**Ajay** — [@Ajay913954](https://github.com/Ajay913954)
