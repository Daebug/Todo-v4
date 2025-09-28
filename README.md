# MinimalTasks

A clean and simple task management application built with React and Vite. Track your daily tasks with an intuitive interface that focuses on getting things done.

## Features

- **Add Tasks**: Create new tasks with a simple input form
- **Mark Complete**: Check off completed tasks with a single click
- **Edit Tasks**: Double-click or use the edit button to modify task text inline
- **Delete Tasks**: Remove tasks you no longer need
- **Filter Tasks**: View all tasks, only active tasks, or only completed tasks
- **Clear Completed**: Remove all completed tasks at once
- **Persistent Storage**: Tasks are automatically saved to localStorage
- **Task Counter**: See how many active tasks remain
- **Empty State**: Helpful placeholder when no tasks exist

## Tech Stack

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **CSS Modules** - Component-scoped styling
- **ESLint** - Code linting and formatting
- **localStorage** - Client-side data persistence

## Project Structure

```
src/
├── components/           # React components
│   ├── Header.jsx       # App header with filters and task count
│   ├── TaskForm.jsx     # Form for adding new tasks
│   ├── TaskList.jsx     # Container for task items
│   ├── TaskItem.jsx     # Individual task component with edit/delete
│   ├── EmptyState.jsx   # Placeholder when no tasks exist
│   └── Icons.jsx        # SVG icon components
├── styles/              # CSS files
│   ├── Header.css
│   ├── TaskForm.css
│   ├── TaskList.css
│   ├── TaskItem.css
│   └── EmptyState.css
├── App.jsx              # Main application component
├── App.css              # Global application styles
└── main.jsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Usage

1. **Adding Tasks**: Type in the input field and click "Add" or press Enter
2. **Completing Tasks**: Click the checkbox next to any task to mark it complete
3. **Editing Tasks**: Click the edit (pencil) icon or double-click on a task to edit it inline
4. **Deleting Tasks**: Click the delete (trash) icon to remove a task
5. **Filtering**: Use the "All", "Active", or "Completed" buttons to filter your view
6. **Clearing Completed**: When you have completed tasks, click "Clear completed" to remove them all

## Data Persistence

Tasks are automatically saved to your browser's localStorage, so they'll persist between sessions. No server or database setup required.

## Browser Support

This application uses modern JavaScript features and is compatible with:
- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+
