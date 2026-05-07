# 🚀 StackSpend AI - The Intelligent Spend Auditor

![StackSpend Banner](https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2000&auto=format&fit=crop)

**StackSpend AI** is a production-grade SaaS application designed to help high-growth startups and enterprises audit their AI tool stack. It identifies redundant subscriptions, seat inefficiencies, and provides deterministic cost-reduction recommendations powered by AI.

## ✨ Key Features

- 🔍 **Deterministic Audit Engine**: Hardcoded business logic to detect common AI overlaps (e.g., Cursor vs Claude Pro).
- 🧠 **AI-Powered Summaries**: Generates executive insights using DeepSeek/GPT-4o-mini via OpenRouter.
- 📊 **Visual Cost Analytics**: Beautiful Recharts-based dashboard showing Current vs. Optimized spend.
- 🔐 **Enterprise Auth**: Secure magic-link authentication via Supabase.
- 🗄️ **Data Persistence**: Full audit history stored in Supabase with RLS (Row Level Security).
- 📄 **Export & Share**: Professional PDF export and shareable audit links.

---

## 🏗 System Architecture

```mermaid
graph TD
    User((User)) -->|Adds Tools| Frontend[Next.js 15 Client]
    Frontend -->|Triggers| AuditEngine[Deterministic Logic Engine]
    AuditEngine -->|Calculates| Results[Audit Results]
    Frontend -->|Requests| ServerAction[Next.js Server Action]
    ServerAction -->|Prompts| OpenRouter[AI Summary API]
    ServerAction -->|Persists| Supabase[(Supabase DB)]
    Supabase -->|RLS Protected| Auth[Supabase Auth]
    ServerAction -->|Triggers| Resend[Email API]
    Resend -->|Report| User
```

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Server Actions)
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **AI**: OpenRouter (DeepSeek / GPT-4o-mini)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animation**: Framer Motion

---

## 🚦 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/ShreyashPatil530/StackSpend.git
cd StackSpend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file with the following:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
OPENROUTER_API_KEY=your_openrouter_key
RESEND_API_KEY=your_resend_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
```

---

## 📖 Example Audit Scenario

**Inputs**:
- **Tool**: Claude
- **Plan**: Team
- **Monthly Spend**: $100
- **Seats**: 2

**Output**:
- **Recommendation**: Downgrade to Pro.
- **Reasoning**: Team plan requires 5 seats min to be efficient. With 2 seats, you're paying a $60/mo premium.
- **Potential Savings**: $60/mo ($720/year).

---

## 👤 Author

**Shreyash Patil**
- GitHub: [@ShreyashPatil530](https://github.com/ShreyashPatil530)
- Role: Full-Stack SaaS Engineer

---

## 📄 License

MIT License - Copyright (c) 2026 Shreyash Patil
