# 🏓 GearGuru India

An advanced, SEO-optimized **Table Tennis Gear Price Aggregator & AI Advisor** built for competitive players in the Indian market. Compare live prices of professional blades and rubbers across niche authorized distributors, view interactive charts, explore top Indian pro players' setups, and consult a dual-LLM AI advisor.

## 🚀 Key Features

1. **Price Comparison Engine & Database**
   - Automatically crawls and normalizes product listings from specialized Indian table tennis retailers (*Topspin.in*, *TT Empire*, *Table Tennis Lover*, *World of TT*).
   - Solves the problem of fragmented catalog naming (e.g., matching `"Fastarc G-1"` to `"Fastarc G1"`) via a custom **Fuzzy Alias Normalization Schema** in MongoDB.
   - Computes live savings comparison versus the best available deal in the Indian market.

2. **Interactive Data Visualizations**
   - Renders beautiful, clean, responsive bar charts using **Recharts** to compare real-time store prices at a glance.
   - Highlights the "Best Price" option and tags out-of-stock items dynamically.

3. **Dual-LLM AI Advisor (Vercel AI SDK)**
   - Integrates a conversational chat interface powered by **Vercel AI SDK** with streaming responses.
   - Employs a **Resilient Fallback Architecture**: routes queries to **Groq LLaMA 3.3** for blazing-fast inference speeds (~500+ tokens/sec), automatically falling back to **Google Gemini 2.0 Flash** via the Google AI SDK if Groq rate limits are encountered.
   - The AI is context-coached to advise users on setups based on budget (INR), playing level, table position, and style.

4. **Pro Player Setup Index**
   - Explore complete custom configurations (blade, forehand, and backhand rubber) used by India's top champions like **Sharath Kamal** (Andro CI setup) and **Manika Batra** (long-pip twiddling setup).
   - Computes aggregated "Total Setup Cost" based on the cheapest current live prices for each component.

5. **Cheerio Web Scraper API**
   - Features a scheduled server-side web crawler using **Cheerio** that parses search pages of ecommerce platforms to update price and stock listings dynamically.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Vanilla CSS (Tailwind config included)
- **Database**: MongoDB & Mongoose ORM
- **Automation & Crawling**: Cheerio, Node Fetch, Node-Cron
- **AI Integrations**: Vercel AI SDK, Groq SDK, Google AI SDK
- **Data Visualization**: Recharts, Lucide Icons

---

## 📂 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Home page with hero, stats & product grid
│   ├── compare/[product]/page.tsx  # Product details, Recharts & price table
│   ├── pros/page.tsx                # Pro player setups & aggregated pricing
│   ├── advisor/page.tsx            # AI Gear Advisor page
│   └── api/
│       ├── seed/route.ts           # Seeding endpoint
│       ├── products/route.ts       # Products endpoints
│       ├── scrape/route.ts         # Cheerio-based scraping endpoint
│       └── advisor/route.ts        # Resilient AI streaming route
├── components/
│   ├── Navbar.tsx
│   ├── SearchBar.tsx
│   ├── ProductCard.tsx
│   ├── PriceComparisonTable.tsx
│   ├── PriceChart.tsx
│   ├── ProPlayerCard.tsx
│   └── GearAdvisor.tsx             # useChat chat interface component
├── lib/
│   ├── mongodb.ts                  # Serverless Mongoose connection pool
│   └── ai.ts                       # Dual-LLM Groq/Gemini setup
└── models/
    ├── Product.ts
    ├── PriceEntry.ts
    └── ProPlayer.ts
```

---

## ⚙️ Local Development Setup

### 1. Prerequisites
- Node.js 18.x or 20.x
- MongoDB Atlas cluster credentials

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/gearguru
GROQ_API_KEY=your_groq_api_key
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Seed the Database
Make a `POST` request to `/api/seed` or run the following command in PowerShell to seed the database with initial products, prices, and pro setups:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/seed" -Method POST
```

---

## 🗃️ MongoDB Schema Overview

### Product Schema
```ts
{
  slug: string,           // Unique product identifier (e.g. "butterfly-viscaria-alc")
  name: string,           // Product name
  category: 'blade' | 'rubber',
  brand: string,
  imageUrl: string,
  aliases: string[],      // Alternate names for normalization
  specs: {
    speed?: number,
    spin?: number,
    control?: number,
    hardness?: string,
    type?: string,
  },
  description?: string
}
```

### Price Entry Schema
```ts
{
  productId: ObjectId,    // References Product
  store: 'topspin' | 'tt-empire' | 'tt-lover' | 'wott',
  storeName: string,
  storeUrl: string,
  price: number,
  currency: 'INR',
  inStock: boolean,
  buyUrl: string,
  scrapedAt: Date
}
```
