# Kanban Board

A simple and interactive Kanban board application built with React, featuring drag-and-drop functionality and localStorage persistence.

## Features

- ✅ Three columns: "To Do", "Doing", and "Done"
- ✅ Add new tasks via text input form
- ✅ Display tasks as cards under their respective columns
- ✅ Drag and drop tasks between columns
- ✅ Delete tasks with a single click
- ✅ LocalStorage persistence (tasks are saved automatically)
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Technology Stack

- **React 18** - UI library
- **@hello-pangea/dnd** - Drag and drop functionality (React 18 compatible fork)
- **Vite** - Build tool and development server
- **CSS3** - Styling

## Deployment

### Deploy to Vercel (Recommended)

1. **Via Vercel Website (Easiest)**:
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "Add New..." → "Project"
   - Import your `Kanban` repository
   - Click "Deploy" (Vercel auto-detects Vite projects)
   - Your app will be live in 1-2 minutes!

2. **Via Vercel CLI**:
   ```bash
   npm install -g vercel
   vercel login
   vercel --prod
   ```

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

### Live Demo
Once deployed, you can access your Kanban board at a URL like: `https://kanban-yourusername.vercel.app`

## Project Structure

```
Kanban/
├── src/
│   ├── components/
│   │   ├── Column.jsx
│   │   ├── Column.css
│   │   ├── TaskCard.jsx
│   │   ├── TaskCard.css
│   │   ├── AddTaskForm.jsx
│   │   └── AddTaskForm.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Usage

1. **Add a task**: Type a task description in the input field at the top and click "Add Task"
2. **Move a task**: Click and drag a task card to move it between columns
3. **Delete a task**: Click the "×" button on any task card to delete it

All changes are automatically saved to localStorage and will persist across page refreshes.

