# 🧩 Kanban Board Component

A modern, interactive, and accessible **Kanban Board** built using **React**, **TypeScript**, **Tailwind CSS**, and **Storybook (Vite)**.  
It provides a polished drag-and-drop interface for managing tasks across multiple columns with a sleek, colorful UI.

---

## 🚀 Live Storybook Demo

🔗 **[View Deployed Storybook](https://your-storybook-link.vercel.app/)**  
*(Replace this with your deployed Storybook link — e.g., Chromatic, Netlify, or Vercel.)*

---

## 🧱 Overview

This project was built for the **Design System Component Library Frontend Challenge**.  
It demonstrates scalable component architecture, modern styling, accessibility, and Storybook documentation.

---

## 🧩 Tech Stack

| Tool | Purpose |
|------|----------|
| **React + TypeScript** | Component logic & type safety |
| **Vite** | Super-fast build tool & dev server |
| **Tailwind CSS** | Utility-first styling & theming |
| **Storybook 10 (Vite)** | Interactive component documentation |
| **date-fns** | Date utilities |
| **clsx** | Conditional class management |
| **Framer Motion (optional)** | Smooth animations |
| **Zustand (optional)** | Lightweight state management |

---

## 📁 Folder Structure

kanban-component/
├── README.md
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.mts
├── .storybook/
│ ├── main.ts
│ └── preview.ts
└── src/
├── components/
│ ├── KanbanBoard/
│ │ ├── KanbanBoard.tsx
│ │ ├── KanbanColumn.tsx
│ │ ├── KanbanCard.tsx
│ │ ├── TaskModal.tsx
│ │ ├── KanbanBoard.types.ts
│ │ ├── KanbanBoard.stories.tsx
│ │ └── primitives/
│ │ ├── Button.tsx
│ │ ├── Modal.tsx
│ │ └── Avatar.tsx
├── hooks/
│ ├── useDragAndDrop.ts
│ └── useKanbanBoard.ts
├── utils/
│ ├── task.utils.ts
│ └── column.utils.ts
├── styles/
│ └── globals.css
├── main.tsx
└── index.html

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repo
```bash
git clone https://github.com/yourusername/kanban-component.git
cd kanban-component
### Install Dependencies
npm install
💻 Run the Project
▶️ Start Storybook
npm run storybook
Storybook runs at: http://localhost:6006/
▶️ Start Dev Server (Optional)
npm run dev


Vite app runs at: http://localhost:5173/
🏗️ Build for Production
# Build component library
npm run build

# Build static Storybook site
npm run build-storybook


Static Storybook files will be available in the /storybook-static folder.
✨ Features

✅ Drag & Drop:
Move tasks between columns or reorder them smoothly using a custom hook.

✅ Task Management:
Create, edit, and delete tasks; manage assignees, priorities, tags, and due dates.

✅ Accessibility:
Fully keyboard navigable with ARIA labels and focus-visible outlines.

✅ Responsive Design:
Optimized layout for desktop, tablet, and mobile.

✅ Beautiful UI:
Modern pastel theme with glassmorphic cards, gradients, and smooth shadows.

✅ Performance Optimized:
Virtualized rendering, memoized updates, and lightweight bundles.

🎨 Tailwind Styling Highlights

Uses CSS variables (--primary, --background, etc.) for dark/light modes.

Includes animations: fade-in, scale-in, and hover effects.

Responsive grid & scroll-snap layout for columns.

Custom utility classes in globals.css:

.u-card → frosted glass card

.u-chip → tag badge

.kanban-board → flex scroll container

🧱 Architecture Overview
Component	Purpose
KanbanBoard.tsx	Layout & column management
KanbanColumn.tsx	Column container & task rendering
KanbanCard.tsx	Task UI (priority, tags, assignee)
TaskModal.tsx	Modal for editing/viewing tasks
useDragAndDrop.ts	Handles pointer-based drag & drop
task.utils.ts	Utility functions for tasks & dates
🧪 Storybook Stories
Story	Description
Default	4-column Kanban board
Empty State	Board with no tasks
Large Dataset	Performance with many tasks
Mobile View	Responsive demo
Interactive Playground	Full DnD + editable story

Run:

npm run storybook

📦 Common Commands
Command	Description
npm run dev	Run Vite dev server
npm run storybook	Launch Storybook
npm run build	Build component bundle
npm run build-storybook	Export static Storybook
npm run preview	Preview built Storybook
🚢 Deployment
Option 1 — Chromatic (Recommended)
npx chromatic --project-token=<your-token>

Option 2 — Vercel

Import repo to Vercel

Choose Vite as the framework

Set output directory: storybook-static

Option 3 — Netlify

Deploy your storybook-static folder

Netlify auto-detects Storybook builds
