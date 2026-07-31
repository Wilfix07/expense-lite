# ExpenseLite 💸

**ExpenseLite** is a modern, fast, and privacy-first client-side expense tracking web app built with Next.js (App Router), TypeScript, and Tailwind CSS. All data is persisted client-side in browser `localStorage`.

---

## ✨ Features

- ➕ **Add & Edit Expenses**: Record transactions with amount ($ USD), description, category, and date.
- 📅 **Monthly Filtering**: Seamlessly filter expenses by month (defaults to current month with quick previous/next month navigation).
- 🏷️ **Category Breakdown**: Interactive visual progress bars and percentage distribution across 8 categories:
  - *Food*, *Transport*, *Housing*, *Utilities*, *Entertainment*, *Shopping*, *Health*, *Other*.
- 💰 **Prominent Monthly Summary**: Hero statistics cards displaying total monthly spending, transaction counts, transaction averages, and largest single expense.
- 📥 **CSV Export**: One-click CSV export of currently filtered monthly transactions.
- 🎨 **Modern Dark UI**: Polished glassmorphism dark interface with micro-interactions, responsive card/table view for mobile & desktop, and clean empty states.
- 🔒 **Client-Side Persistence**: Stores data locally under key `expense-lite-v1` with automatic seed data initialization on first run.

---

## 📍 Project locations

| Copy | Path | Notes |
|------|------|--------|
| **Source (Desktop HERMES)** | `C:\Users\wilfi\OneDrive\Desktop\HERMES\expense-lite` | Deliverable / backup source |
| **Runnable (Linux/WSL)** | `~/projects/expense-lite` | Full install + `node_modules` (OneDrive is slow for npm) |

Prefer running from the WSL path. After editing source on Desktop, sync with:
```bash
rsync -a --exclude node_modules --exclude .next \
  "/mnt/c/Users/wilfi/OneDrive/Desktop/HERMES/expense-lite/" \
  ~/projects/expense-lite/
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18.17+ or higher
- npm 9+

### Installation
```bash
cd ~/projects/expense-lite   # or the HERMES folder
npm install
```

---

## 🚀 Running the App

```bash
cd ~/projects/expense-lite
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Build

To build the application for production:
```bash
npm run build
```

To run the built production app locally:
```bash
npm start
```

---

## 📁 Tech Stack & Project Structure

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Persistence**: Browser `localStorage` (key: `expense-lite-v1`)

```
expense-lite/
├── app/
│   ├── globals.css         # Custom dark theme & glassmorphic utilities
│   ├── layout.tsx          # Root layout & Metadata
│   └── page.tsx            # Main App Page & Client State Management
├── components/
│   ├── CategoryBreakdown.tsx # Visual category spending distribution
│   ├── ConfirmDialog.tsx   # Modal for confirmation prompts
│   ├── ExpenseList.tsx     # Filterable, searchable list & responsive cards
│   ├── ExpenseModal.tsx    # Add / Edit Expense modal dialog
│   ├── ExpenseSummary.tsx  # Hero cards with prominent monthly stats
│   ├── Header.tsx          # App header & action bar
│   └── MonthPicker.tsx     # Month navigation & picker
├── lib/
│   ├── constants.ts        # Category metadata & initial seed data
│   ├── storage.ts          # localStorage service & seed loader
│   └── utils.ts            # Currency formatters, CSV export & month helpers
└── types/
    └── expense.ts          # Expense & Category type definitions
```
