# TaskFlow - React To-Do Application
> **EdQuest Assignment: React App Project**

A modern, responsive, and feature-rich To-Do List web application built with **React functional components**, **React Hooks** (`useState`, `useEffect`), and a clean component-driven architecture.

---

## 📌 Table of Contents
1. [Project Overview](#-project-overview)
2. [Component Structure & Hierarchy](#-component-structure--hierarchy)
3. [Props & Data Flow](#-props--data-flow)
4. [State Management](#-state-management)
5. [Key Features](#-key-features)
6. [Tech Stack](#-tech-stack)
7. [Installation & How to Run](#-installation--how-to-run)
8. [Project Directory Layout](#-project-directory-layout)

---

## 🚀 Project Overview

TaskFlow is designed to showcase core React principles:
- Breaking a user interface down into **modular, reusable functional components**.
- Demonstrating **unidirectional data flow** from parent to child components via `props`.
- Managing dynamic state using React Hooks (`useState`) without external state libraries.
- Providing clean client-side validation to prevent empty tasks from being added.
- Delivering a modern, responsive UI with zero backend or database dependencies.

---

## 🧩 Component Structure & Hierarchy

The application is structured into clearly separated functional components:

```
App (Root Component & State Holder)
 ├── Header
 │    └── Displays brand logo, current date, task counters, and progress bar
 │
 ├── TodoForm
 │    └── Controlled form for task input, priority selection, category, and validation
 │
 └── Main Content Card
      ├── FilterBar
      │    └── Search input, filter buttons (All / Active / Completed), and Clear Completed action
      │
      └── TodoList
           └── Maps through task list or displays empty state
                └── TodoItem (Rendered for each task)
                     ├── Checkbox toggle button
                     ├── Task text & strike-through completion style
                     ├── Priority & Category badges
                     ├── Timestamp indicator
                     └── Delete action button
```

### Component Roles:

1. **`App` (`src/App.jsx`)**:
   - Central orchestrator of the app.
   - Holds the main `todos` state array, `filter` state, and `searchQuery` state.
   - Defines handler functions (`handleAddTodo`, `handleToggleTodo`, `handleDeleteTodo`, `handleClearCompleted`).
   - Automatically synchronizes tasks with the browser's `localStorage`.

2. **`Header` (`src/components/Header.jsx`)**:
   - Receives `totalTasks`, `activeTasks`, and `completedTasks` via props.
   - Displays real-time progress percentage with a visual progress bar.

3. **`TodoForm` (`src/components/TodoForm.jsx`)**:
   - Manages local state for the input text, priority level, and category.
   - **Validation**: Checks for empty or whitespace-only inputs and renders an inline warning banner.
   - Triggers the `onAddTodo(text, priority, category)` prop callback upon valid submission and clears the form.

4. **`FilterBar` (`src/components/FilterBar.jsx`)**:
   - Receives current filter, search query, completed task count, and callback functions via props.
   - Provides instant search filtering and tabs to view "All", "Active", or "Completed" tasks.

5. **`TodoList` (`src/components/TodoList.jsx`)**:
   - Receives the filtered `todos` array and callbacks as props.
   - Renders a helpful contextual empty state if no tasks match the filter or search.
   - Iterates through the list and renders individual `TodoItem` components with unique keys.

6. **`TodoItem` (`src/components/TodoItem.jsx`)**:
   - Pure presentational component that receives an individual `todo` object and action callbacks (`onToggleTodo`, `onDeleteTodo`).
   - Handles visual strikethrough and styling when completed.

---

## 🔄 Props & Data Flow

This project strictly adheres to **React's Unidirectional Data Flow**:

```
                 ┌────────────────────────────────┐
                 │          App Component         │
                 │   (State: todos, filter, etc.)  │
                 └───────────────┬────────────────┘
                                 │
         ┌───────────────────────┼────────────────────────┐
         │ (Props: onAddTodo)    │ (Props: todos,         │ (Props: filter,
         ▼                       │  onToggle, onDelete)   │  onFilterChange)
  ┌──────────────┐               ▼                        ▼
  │   TodoForm   │        ┌──────────────┐         ┌──────────────┐
  │              │        │   TodoList   │         │  FilterBar   │
  └──────────────┘        └──────┬───────┘         └──────────────┘
                                 │
                                 │ (Props: todo, onToggle, onDelete)
                                 ▼
                          ┌──────────────┐
                          │   TodoItem   │
                          └──────────────┘
```

- **Top-Down Data Flow**: The `App` component passes down the task data and state values as `props` to child components (`TodoList`, `Header`, `FilterBar`).
- **Bottom-Up Communication (Callbacks)**: Child components (`TodoForm`, `TodoItem`, `FilterBar`) trigger callback functions passed down from `App` (`onAddTodo`, `onToggleTodo`, `onDeleteTodo`) to request state updates.

---

## 🧠 State Management

- **`useState` Hook**:
  - `todos`: Central array holding all task objects `{ id, text, completed, priority, category, createdAt }`.
  - `filter`: String indicating the active view tab (`'all'`, `'active'`, or `'completed'`).
  - `searchQuery`: String for real-time task search filtering.
  - `text`, `priority`, `category`, `errorMessage`: Form-level local state within `TodoForm`.
- **`useEffect` Hook**:
  - Automatically serializes and saves `todos` to `localStorage` whenever tasks are created, toggled, or deleted, ensuring persistence across page reloads.

---

## ✨ Key Features

- ✅ **Add Tasks**: Add new tasks with custom priority levels (High, Medium, Low) and categories (Work, Study, Personal, Health, General).
- ✅ **Prevent Empty Tasks**: Input validation stops empty or whitespace-only submissions and shows clear error messages.
- ✅ **View All Tasks**: Clean list display with timestamps and metadata tags.
- ✅ **Toggle Completion**: Interactive custom checkbox with animated checkmark and strikethrough styling.
- ✅ **Delete Tasks**: Easily remove individual tasks.
- ✅ **Filter by Status**: Switch between All, Active, and Completed tasks.
- ✅ **Instant Search**: Search tasks in real-time by text or category name.
- ✅ **Bulk Clear**: One-click deletion of all completed tasks.
- ✅ **Progress Analytics**: Real-time progress bar and task counters.
- ✅ **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop viewports.
- ✅ **Local Persistence**: Tasks persist locally in your browser storage.

---

## 🛠️ Tech Stack

- **React 18** (Functional components, Hooks)
- **Vite** (Next-generation frontend tooling and bundler)
- **Vanilla CSS** (Custom design system, glassmorphism, responsive CSS grid/flexbox)
- **Lucide React** (Clean, modern iconography)
- **Google Fonts** (Plus Jakarta Sans & Inter)

---

## 💻 Installation & How to Run

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16 or newer) installed.

### 1. Open Terminal and Navigate to Project Directory
```bash
cd "C:\Users\singh\.gemini\antigravity-ide\scratch\react-app-project"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Open in Browser
Open your browser and navigate to:
```
http://localhost:3000
```
*(or the port indicated in your terminal)*

### 5. Build for Production (Optional)
```bash
npm run build
```

---

## 📁 Project Directory Layout

```
react-app-project/
├── index.html                  # HTML entry template with fonts and metadata
├── package.json                # Project dependencies and npm scripts
├── vite.config.js              # Vite configuration
├── README.md                   # Assignment documentation
└── src/
    ├── main.jsx                # Application root mounting file
    ├── App.jsx                 # Central App component (State & orchestration)
    ├── index.css               # Design system, CSS variables & animations
    └── components/
        ├── Header.jsx          # Header with branding & progress stats
        ├── TodoForm.jsx        # Form component with input validation
        ├── FilterBar.jsx       # Search bar and filter tabs
        ├── TodoList.jsx        # List container with empty state handling
        └── TodoItem.jsx        # Single task row with toggle & delete props
```
