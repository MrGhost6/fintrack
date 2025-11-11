# FinTrack – Personal Finance Tracker with Smart Budget Insights
**Version:** Full Production Version  
**Type:** Web + Mobile App  
**Tech Stack:** Next.js + Supabase + TailwindCSS + OpenAI API + Chart.js + Zustand + Vercel

---

## 🧩 Project Overview
FinTrack is a **personal finance platform** that helps users manage their income, expenses, and budgets through a simple interface powered by **AI-driven insights**.  
It tracks user spending, detects overspending patterns, and provides personalized suggestions for better budgeting and savings.

The app offers **cross-platform access** (web + mobile) with a consistent experience and secure cloud storage via Supabase.

---

## 🎯 Core Objectives
1. Provide users with a **clear financial overview** (income, expenses, balance).
2. Allow users to **add, edit, delete, and categorize transactions**.
3. Offer **AI-generated spending insights and recommendations**.
4. Enable users to **create and monitor budgets** for different categories.
5. Display **visual analytics** (charts, trends, and summaries).
6. Ensure **secure authentication** and **real-time synchronization**.

---

## 🧠 AI Features
| Feature | Description | Integration |
|----------|--------------|--------------|
| Smart Budget Advisor | AI analyzes monthly expenses and provides suggestions for saving money | OpenAI API (GPT-based) |
| Spending Insights | Detect overspending or income imbalance patterns | AI-based data analysis |
| Goal-based Tips | AI recommends achievable saving targets | AI prompt + user data |
| Conversational Assistant | Chat-based budget Q&A (“Why did my food expenses increase?”) | ChatGPT API |

---

## 🧱 Architecture Overview

| Layer | Technology | Purpose |
|--------|-------------|----------|
| Frontend | Next.js (TypeScript) | Web UI, routing, and logic |
| Backend | Supabase | Database + Auth + API endpoints |
| AI Layer | OpenAI API | AI insights and chat assistant |
| Styling | TailwindCSS + shadcn/ui | Modern, responsive design |
| Charts | Chart.js / Recharts | Data visualization |
| State Management | Zustand | Global state and session control |
| Hosting | Vercel (frontend) + Supabase Cloud (backend) | Deployment |

---

## 💾 Database Schema (Full Version)

### `users`
| Field | Type | Description |
|--------|------|-------------|
| id | UUID | Unique user ID |
| name | text | Full name |
| email | text | Login email |
| created_at | timestamp | Account creation date |

### `transactions`
| Field | Type | Description |
|--------|------|-------------|
| id | UUID | Transaction ID |
| user_id | UUID | Reference to users.id |
| type | enum("income", "expense") | Transaction type |
| category | text | Spending category |
| amount | decimal | Amount |
| date | date | Transaction date |
| note | text | Optional description |

### `budgets`
| Field | Type | Description |
|--------|------|-------------|
| id | UUID | Budget ID |
| user_id | UUID | Reference to users.id |
| category | text | Category name |
| limit | decimal | Max spending allowed |
| spent | decimal | Current spending |
| month | text | Month name (e.g., “November 2025”) |

### `insights`
| Field | Type | Description |
|--------|------|-------------|
| id | UUID | Insight ID |
| user_id | UUID | Reference to users.id |
| content | text | AI-generated insight text |
| created_at | timestamp | When generated |

---

## 🧭 Page Map
| Page | Description |
|-------|--------------|
| `/` | Landing page with CTA and demo info |
| `/login` | Authentication (Supabase Auth) |
| `/dashboard` | Overview with totals + charts + AI insights |
| `/transactions` | Manage transactions (CRUD) |
| `/budgets` | Manage category budgets |
| `/insights` | Display AI suggestions and trends |
| `/profile` | Manage user settings |

---

## 🧩 Component Map
| Component | Description |
|------------|--------------|
| `Navbar` | Navigation bar with user info and logout |
| `DashboardCard` | Reusable summary card (income, expense, balance) |
| `TransactionForm` | Form for adding or editing transactions |
| `TransactionList` | Displays transactions with filters |
| `SpendingChart` | Pie/line chart of expenses |
| `BudgetTracker` | Budget progress visualization |
| `AIInsightsPanel` | Displays AI-generated tips |
| `ChatAssistant` | Chat UI for personal finance questions |

---

## 🧰 Folder Structure

fintrack/
├── .env.local
├── next.config.js
├── package.json
├── tsconfig.json
├── README.md
│
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # Landing Page
│   │   ├── login/
│   │   │   └── page.tsx                  # Auth Page
│   │   ├── dashboard/
│   │   │   ├── page.tsx                  # Overview Dashboard
│   │   │   ├── components/
│   │   │   │   ├── OverviewCards.tsx
│   │   │   │   ├── SpendingChart.tsx
│   │   │   │   ├── BudgetProgress.tsx
│   │   │   │   └── InsightsPanel.tsx
│   │   │   └── hooks/
│   │   │       └── useDashboardData.ts
│   │   ├── transactions/
│   │   │   ├── page.tsx
│   │   │   ├── components/
│   │   │   │   ├── TransactionForm.tsx
│   │   │   │   ├── TransactionTable.tsx
│   │   │   │   └── CategoryFilter.tsx
│   │   │   └── hooks/
│   │   │       └── useTransactions.ts
│   │   ├── budgets/
│   │   │   ├── page.tsx
│   │   │   ├── components/
│   │   │   │   ├── BudgetCard.tsx
│   │   │   │   ├── BudgetForm.tsx
│   │   │   │   └── BudgetChart.tsx
│   │   │   └── hooks/
│   │   │       └── useBudgets.ts
│   │   ├── goals/
│   │   │   ├── page.tsx
│   │   │   ├── components/
│   │   │   │   ├── GoalCard.tsx
│   │   │   │   ├── GoalForm.tsx
│   │   │   │   └── GoalProgress.tsx
│   │   │   └── hooks/
│   │   │       └── useGoals.ts
│   │   ├── insights/
│   │   │   ├── page.tsx
│   │   │   └── components/
│   │   │       ├── InsightCard.tsx
│   │   │       └── InsightList.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── insights/
│   │       │   └── route.ts              # AI or rule-based budget insights
│   │       ├── budgets/
│   │       │   └── route.ts
│   │       ├── goals/
│   │       │   └── route.ts
│   │       └── transactions/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── ui/                           # Reusable UI (Buttons, Cards, Modals)
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ChartContainer.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   └── charts/
│   │       ├── PieChart.tsx
│   │       ├── LineChart.tsx
│   │       └── BarChart.tsx
│   │
│   ├── lib/
│   │   ├── supabaseClient.ts             # Supabase initialization
│   │   ├── utils.ts                      # General utilities
│   │   └── aiInsights.ts                 # OpenAI / AI logic handler
│   │
│   ├── store/
│   │   ├── useAuthStore.ts
│   │   ├── useTransactionStore.ts
│   │   ├── useBudgetStore.ts
│   │   └── useGoalStore.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   └── tailwind.css
│   │
│   └── types/
│       ├── transaction.ts
│       ├── budget.ts
│       ├── goal.ts
│       ├── insight.ts
│       └── user.ts
│
└── docs/
    ├── context.md                        # Project blueprint (this file)
    ├── api-reference.md
    └── setup-guide.md
---

## 🧭 User Flow
1. User signs up → redirected to Dashboard  
2. Adds transactions → Dashboard updates totals & charts  
3. Sets category budgets → Budget Tracker visualizes progress  
4. AI analyzes spending → Insights shown on Insights Page  
5. User interacts with Chat Assistant for advice

---