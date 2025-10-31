# Complete Code Explanation for Beginners

This guide explains every single line of code in our Kanban board project. It's designed for people new to React and JavaScript.

---

## What is JSX?

**JSX** stands for "JavaScript XML". It looks like HTML, but it's actually JavaScript code that gets converted into HTML by React. Here's why:

- In regular HTML: `<div>Hello</div>` is just HTML
- In JSX: `<div>Hello</div>` is actually JavaScript code that creates a React element
- Files ending in `.jsx` tell your code editor and tools that this file contains JSX syntax

Think of JSX as a way to write HTML-like code inside your JavaScript files. React takes this JSX and converts it into real HTML that browsers can understand.

---

## File Structure Overview

```
Kanban/
├── index.html          → The entry point HTML file
├── src/
│   ├── main.jsx        → The file that starts our React app
│   ├── App.jsx         → Our main component (the whole board)
│   ├── components/     → Smaller reusable pieces
│   │   ├── AddTaskForm.jsx  → Form to add new tasks
│   │   ├── Column.jsx       → One column (To Do, Doing, Done)
│   │   └── TaskCard.jsx     → One individual task card
```

---

## 1. index.html - The HTML Entry Point

```html
<!DOCTYPE html>
<html lang="en">
```

**Line 1:** `<!DOCTYPE html>` tells the browser "this is an HTML5 document"
**Line 2:** The opening `<html>` tag with `lang="en"` (language is English)

```html
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Kanban Board</title>
  </head>
```

**Line 3-7:** The `<head>` contains metadata about the page:
- `charset="UTF-8"` → Allows special characters (like é, ñ, etc.)
- `viewport` → Makes the page work well on mobile devices
- `<title>` → The text you see in the browser tab

```html
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**Line 8-10:** The `<body>` contains what users see:
- `<div id="root"></div>` → An empty div where React will "mount" (attach) our entire app
- `<script>` → Loads our main.jsx file. `type="module"` means it uses modern JavaScript modules

**Key concept:** This is a nearly empty HTML file! React will fill the `<div id="root">` with our entire application.

---

## 2. src/main.jsx - Starting the React App

```javascript
import React from 'react'
```

**Line 1:** `import` brings in code from other files or packages.
- `React` is a library that gives us tools to build user interfaces
- `from 'react'` means we're importing from the `react` package (installed via npm)

```javascript
import ReactDOM from 'react-dom/client'
```

**Line 2:** `ReactDOM` is React's way of talking to the browser's DOM (Document Object Model - the HTML structure).
- The `/client` part is for React 18's new way of rendering

```javascript
import App from './App.jsx'
```

**Line 3:** Importing our `App` component from the same folder
- `./` means "current folder"
- We're importing the `App` function/component we'll see later

```javascript
import './index.css'
```

**Line 4:** Importing CSS file for basic styling
- This applies styles globally (to the whole app)

```javascript
ReactDOM.createRoot(document.getElementById('root')).render(
```

**Line 6:** Breaking this down:
- `document.getElementById('root')` → Finds the `<div id="root">` in our HTML
- `.createRoot()` → Creates a React root (React 18's new way)
- `.render()` → This is what actually puts our React app on the page

```javascript
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Line 7-9:**
- `<React.StrictMode>` → A wrapper that helps find bugs during development
- `<App />` → This is our main App component! The `< />` means it's a "self-closing" JSX tag
- The comma after `</React.StrictMode>` is JavaScript syntax - it's okay to have it

**What happens:** React takes our `<App />` component, converts it to HTML, and puts it inside the `<div id="root">` in our HTML file.

---

## 3. src/App.jsx - The Main Component

### Understanding React Components

A **component** is a reusable piece of code that returns JSX (HTML-like code). Think of it like a LEGO block that you can use multiple times.

### The Imports

```javascript
import { useState, useEffect } from 'react'
```

**Line 1:** Importing two React **hooks**:
- **`useState`** → Lets components "remember" data (like tasks in our board)
- **`useEffect`** → Runs code at specific times (like when the page loads)
- The curly braces `{ }` mean we're importing specific named exports

**What is a Hook?** A hook is a special React function that starts with `use`. It lets you "hook into" React features.

```javascript
import { DragDropContext } from 'react-beautiful-dnd'
```

**Line 2:** Importing `DragDropContext` from a library for drag-and-drop functionality

```javascript
import Column from './components/Column'
import AddTaskForm from './components/AddTaskForm'
```

**Lines 3-4:** Importing our custom components

```javascript
import './App.css'
```

**Line 5:** Importing styles for this component

### Constants

```javascript
const COLUMNS = {
  TODO: 'todo',
  DOING: 'doing',
  DONE: 'done'
}
```

**Lines 7-11:** Creating a **constant** object
- `const` means this value won't change
- This object stores the IDs we'll use for our three columns
- Instead of writing `'todo'` everywhere, we write `COLUMNS.TODO` (easier to avoid typos)

### The App Function Component

```javascript
function App() {
```

**Line 13:** Defining our main component as a function
- `function` is the JavaScript keyword to create a function
- `App` is the name (must start with capital letter in React)
- `()` means it takes no parameters (yet - but it will use hooks inside)

### useState Hook - Managing State

```javascript
const [tasks, setTasks] = useState({
  [COLUMNS.TODO]: [],
  [COLUMNS.DOING]: [],
  [COLUMNS.DONE]: []
})
```

**Lines 14-18:** This is **destructuring assignment** and **useState**:

**What is useState?**
- `useState` creates "state" - data that can change and triggers re-renders
- When state changes, React automatically updates what's on screen

**Breaking it down:**
- `useState({ ... })` → Creates state with an initial value (an object with three empty arrays)
- `[tasks, setTasks]` → Destructuring:
  - `tasks` → The current value of state (the tasks object)
  - `setTasks` → A function to update `tasks`
- `{ [COLUMNS.TODO]: [], ... }` → An object where:
  - `[COLUMNS.TODO]` is a **computed property name** (becomes `'todo'`)
  - Each property has an empty array `[]` as its value
  - These arrays will hold our task objects

**Example of state:**
```javascript
// Initially:
tasks = {
  todo: [],
  doing: [],
  done: []
}

// After adding a task:
tasks = {
  todo: [{ id: '1', text: 'Learn React' }],
  doing: [],
  done: []
}
```

### useEffect Hook - Loading from localStorage

```javascript
// Load tasks from localStorage on mount
useEffect(() => {
```

**Lines 20-21:** Starting a `useEffect` hook
- **What is useEffect?** It runs code after the component renders
- The empty array `[]` at the end (line 30) means "run only once when component first appears"

```javascript
const savedTasks = localStorage.getItem('kanbanTasks')
```

**Line 22:** Getting saved data from browser's localStorage
- `localStorage` is browser storage that persists even after closing the browser
- `getItem('kanbanTasks')` → Gets the value stored under the key `'kanbanTasks'`
- Returns `null` if nothing was saved before

```javascript
if (savedTasks) {
```

**Line 23:** Checking if there was saved data
- `if (savedTasks)` → Only runs if `savedTasks` is not `null` or empty

```javascript
try {
  setTasks(JSON.parse(savedTasks))
} catch (error) {
  console.error('Error loading tasks from localStorage:', error)
}
```

**Lines 24-28:** Error handling:
- `try { ... }` → Tries to run code
- `JSON.parse(savedTasks)` → Converts JSON string back to JavaScript object
  - localStorage stores strings, so we need to convert back
- `setTasks(...)` → Updates our state with the loaded tasks
- `catch (error)` → If something goes wrong, catch the error
- `console.error(...)` → Print error to browser console for debugging

```javascript
}, [])
```

**Line 30:** The dependency array
- `[]` (empty array) means "run this effect only once when component first mounts"
- If we wanted it to run when a variable changes, we'd put that variable in the array

### useEffect Hook - Saving to localStorage

```javascript
// Save tasks to localStorage whenever tasks change
useEffect(() => {
  localStorage.setItem('kanbanTasks', JSON.stringify(tasks))
}, [tasks])
```

**Lines 32-35:** Another `useEffect` that runs whenever `tasks` changes
- `localStorage.setItem('kanbanTasks', ...)` → Saves to localStorage
- `JSON.stringify(tasks)` → Converts JavaScript object to JSON string (required for localStorage)
- `[tasks]` → Dependency array: "run this effect whenever `tasks` changes"

**Why two useEffects?**
1. First one: Load saved tasks when app starts
2. Second one: Save tasks whenever they change

### addTask Function

```javascript
const addTask = (taskText) => {
```

**Line 37:** Creating a function that takes `taskText` as a parameter
- `const addTask` → Function stored in a constant
- `(taskText)` → Parameter - the text of the task user wants to add

```javascript
if (taskText.trim() === '') return
```

**Line 38:** Validation - don't add empty tasks
- `taskText.trim()` → Removes whitespace from start/end
- `=== ''` → Checks if result is empty string
- `return` → Exits function early if empty (doesn't add task)

```javascript
const newTask = {
  id: Date.now().toString(),
  text: taskText.trim(),
  createdAt: new Date().toISOString()
}
```

**Lines 40-44:** Creating a new task object
- `{ ... }` → Object literal syntax
- `id: Date.now().toString()` → Unique ID
  - `Date.now()` → Current timestamp in milliseconds
  - `.toString()` → Converts number to string (e.g., `1234567890` → `"1234567890"`)
- `text: taskText.trim()` → The task text, trimmed of extra spaces
- `createdAt: ...` → When task was created (for future use, like sorting)

```javascript
setTasks(prev => ({
  ...prev,
  [COLUMNS.TODO]: [...prev[COLUMNS.TODO], newTask]
}))
```

**Lines 46-49:** Updating state - this is important!

**Breaking it down:**
- `setTasks(prev => ...)` → Using the function form of setState
  - `prev` is the previous/current value of `tasks`
  - We need this because we're updating based on current state

- `({ ...prev, ... })` → Creating a new object
  - `...prev` → **Spread operator** - copies all properties from `prev`
  - Then we override specific properties

- `[COLUMNS.TODO]: [...prev[COLUMNS.TODO], newTask]`
  - `[COLUMNS.TODO]` → Computed property name (`'todo'`)
  - `[...prev[COLUMNS.TODO], newTask]` → Spreads the old array and adds `newTask` at the end
  - We create a new array instead of modifying the old one (React requirement)

**Why create a new object/array?** React needs to detect changes. If we modify the old object directly, React won't know anything changed. Creating a new one ensures React sees the change.

### deleteTask Function

```javascript
const deleteTask = (columnId, taskId) => {
```

**Line 52:** Function that takes two parameters
- `columnId` → Which column the task is in (`'todo'`, `'doing'`, or `'done'`)
- `taskId` → The ID of the task to delete

```javascript
setTasks(prev => ({
  ...prev,
  [columnId]: prev[columnId].filter(task => task.id !== taskId)
}))
```

**Lines 53-56:** Updating state to remove the task

- `...prev` → Copy all columns
- `[columnId]: ...` → Update the specific column
- `.filter(task => task.id !== taskId)` → Array method that keeps only tasks where ID doesn't match
  - Goes through each task in the array
  - Keeps tasks where `task.id !== taskId` (not equal to the one we're deleting)
  - Returns a new array without the deleted task

**Example:**
```javascript
// Before: ['task1', 'task2', 'task3']
// Delete 'task2'
// After: ['task1', 'task3']
```

### onDragEnd Function - Handling Drag and Drop

```javascript
const onDragEnd = (result) => {
```

**Line 59:** Function called when user finishes dragging a task
- `result` → Object containing information about the drag (where it came from, where it went)

```javascript
const { destination, source, draggableId } = result
```

**Line 60:** **Destructuring** - extracting properties from `result`
- `destination` → Where the task was dropped
- `source` → Where the task started
- `draggableId` → The ID of the task that was dragged

**Example `result` object:**
```javascript
{
  destination: { droppableId: 'doing', index: 1 },
  source: { droppableId: 'todo', index: 0 },
  draggableId: '1234567890'
}
```

### Understanding droppableId and index

**What is `droppableId`?**
- `droppableId` is the **unique identifier** for a drop zone (a column where tasks can be dropped)
- In our app, we have three columns with IDs: `'todo'`, `'doing'`, and `'done'`
- When you set up a `<Droppable>` component (in Column.jsx), you give it a `droppableId` prop
- The library tracks where tasks are by this ID

**Example:**
```javascript
// In Column.jsx, each column has a different droppableId:
<Droppable droppableId="todo">     // First column
<Droppable droppableId="doing">    // Second column
<Droppable droppableId="done">     // Third column
```

**What is `index`?**
- `index` is the **position** of a task within its column's array
- Arrays in JavaScript use **zero-based indexing** (first item is 0, second is 1, etc.)
- `index` tells us exactly which position the task is at in the list

**Visual Example:**
Imagine your "To Do" column has these tasks:
```
Index 0: "Buy groceries"
Index 1: "Do laundry"      ← You're dragging this one
Index 2: "Call mom"
```

In this case:
- `source.droppableId = 'todo'` (which column)
- `source.index = 1` (which position - the second task)

**The `result` object structure:**
When you drag a task, react-beautiful-dnd creates a `result` object like this:
```javascript
{
  draggableId: '1698765432',           // The unique ID of the task being dragged
  source: {
    droppableId: 'todo',                // Which column it came FROM
    index: 1                            // Which position in that column (0 = first, 1 = second, etc.)
  },
  destination: {
    droppableId: 'doing',               // Which column it was dropped INTO
    index: 0                            // Which position in the new column
  }
}
```

**Why do we need both `droppableId` and `index`?**
- `droppableId` tells us **which column** (todo/doing/done)
- `index` tells us **which position** within that column (0, 1, 2, etc.)
- Together, they pinpoint the exact location of any task

```javascript
// If dropped outside a droppable area
if (!destination) return
```

**Lines 62-63:** Early exit if dropped outside
- `!destination` → If `destination` is `null` or `undefined` (user dropped outside)
- `return` → Exit function, don't move anything

```javascript
// If dropped in the same position
if (
  destination.droppableId === source.droppableId &&
  destination.index === source.index
) {
  return
}
```

**Lines 65-71:** Early exit if dropped in same spot
- Checks if same column (`droppableId`) AND same position (`index`)
- If yes, no move needed, exit function

```javascript
const sourceColumn = tasks[source.droppableId]
const destColumn = tasks[destination.droppableId]
const task = sourceColumn.find(t => t.id === draggableId)
```

**Lines 73-75:** Getting references to columns and the task

**Line 73:** `const sourceColumn = tasks[source.droppableId]`
- This gets the **array of tasks** from the column where the drag started
- `source.droppableId` is something like `'todo'`, `'doing'`, or `'done'`
- `tasks['todo']` would give us the array of tasks in the "To Do" column
- Example: If `source.droppableId = 'todo'`, then `sourceColumn = tasks['todo']` which might be:
  ```javascript
  [
    { id: '111', text: 'Buy groceries' },
    { id: '222', text: 'Do laundry' },
    { id: '333', text: 'Call mom' }
  ]
  ```

**Line 74:** `const destColumn = tasks[destination.droppableId]`
- Same idea, but for the column where the task was dropped
- Example: If `destination.droppableId = 'doing'`, then `destColumn = tasks['doing']`

**Line 75:** `const task = sourceColumn.find(t => t.id === draggableId)`
- **This is how the code knows which specific task to move!**
- `draggableId` is the unique ID of the task being dragged (like `'222'`)
- `.find()` searches through the `sourceColumn` array
- For each task `t` in the array, it checks if `t.id === draggableId`
- When it finds a match, it returns that entire task object
- Example: If `draggableId = '222'`, it finds `{ id: '222', text: 'Do laundry' }`

**Step-by-step example:**
```javascript
// Our tasks state:
tasks = {
  todo: [
    { id: '111', text: 'Buy groceries' },      // index 0
    { id: '222', text: 'Do laundry' },         // index 1 ← User drags this
    { id: '333', text: 'Call mom' }            // index 2
  ],
  doing: [],
  done: []
}

// User drags "Do laundry" from position 1 in "todo" to position 0 in "doing"
// The result object would be:
result = {
  draggableId: '222',                          // The ID of "Do laundry"
  source: { droppableId: 'todo', index: 1 },
  destination: { droppableId: 'doing', index: 0 }
}

// Line 73: sourceColumn = tasks['todo'] = [
//   { id: '111', text: 'Buy groceries' },
//   { id: '222', text: 'Do laundry' },
//   { id: '333', text: 'Call mom' }
// ]

// Line 74: destColumn = tasks['doing'] = []

// Line 75: task = sourceColumn.find(t => t.id === '222')
//          Goes through array:
//          - Check { id: '111' } === '222'? No, continue
//          - Check { id: '222' } === '222'? Yes! Return this task
//          task = { id: '222', text: 'Do laundry' }
```

```javascript
// Moving within the same column
if (source.droppableId === destination.droppableId) {
```

**Line 78:** Check if moving within same column (just reordering)

```javascript
const newColumn = Array.from(sourceColumn)
newColumn.splice(source.index, 1)
newColumn.splice(destination.index, 0, task)
```

**Lines 79-81:** Reordering within the same array - **Detailed Step-by-Step**

**Line 79:** `const newColumn = Array.from(sourceColumn)`
- Creates a **copy** of the source column array
- Why copy? React requires us to create new objects/arrays, not modify existing ones
- `Array.from()` is a safe way to clone an array
- Now we have `newColumn` as a separate array we can modify without affecting the original

**Line 80:** `newColumn.splice(source.index, 1)`
- **Removes** the task from its original position
- `.splice()` is an array method that modifies arrays
- Syntax: `array.splice(startIndex, deleteCount)`
- `source.index` → Where to start removing (the position the task was at)
- `1` → Remove 1 item (just the task we're moving)
- This removes the task from the old position

**Line 81:** `newColumn.splice(destination.index, 0, task)`
- **Inserts** the task at its new position
- Syntax: `array.splice(startIndex, deleteCount, ...itemsToAdd)`
- `destination.index` → Where to insert (the position where user dropped it)
- `0` → Don't delete anything (we already removed it in line 80)
- `task` → The task object to insert (found in line 75)
- This inserts the task at the new position

### Complete Example: Moving Within Same Column

**Scenario:** User drags "Do laundry" from position 1 to position 0 within the "To Do" column

**Initial state:**
```javascript
sourceColumn = [
  { id: '111', text: 'Buy groceries' },      // index 0
  { id: '222', text: 'Do laundry' },         // index 1 ← Moving this
  { id: '333', text: 'Call mom' }            // index 2
]

source.index = 1          // Where it started
destination.index = 0     // Where it's going
task = { id: '222', text: 'Do laundry' }  // Found using draggableId
```

**Line 79: Create copy**
```javascript
newColumn = [
  { id: '111', text: 'Buy groceries' },
  { id: '222', text: 'Do laundry' },
  { id: '333', text: 'Call mom' }
]
```

**Line 80: Remove from old position (index 1)**
```javascript
newColumn.splice(1, 1)  // Remove 1 item at position 1

// newColumn becomes:
newColumn = [
  { id: '111', text: 'Buy groceries' },      // index 0
  { id: '333', text: 'Call mom' }            // index 1 (was index 2)
]
// "Do laundry" is gone from the array
```

**Line 81: Insert at new position (index 0)**
```javascript
newColumn.splice(0, 0, task)  // Insert task at position 0, delete nothing

// newColumn becomes:
newColumn = [
  { id: '222', text: 'Do laundry' },         // index 0 ← Inserted here
  { id: '111', text: 'Buy groceries' },     // index 1 (pushed down)
  { id: '333', text: 'Call mom' }            // index 2 (pushed down)
]
```

**Why we need both operations:**
- We can't just move an item in an array directly
- We must: **remove** it from the old position, then **insert** it at the new position
- `.splice()` is the perfect tool because it can both remove and insert

**Why we need `task` (line 75):**
- After removing the task in line 80, we need a reference to it
- `task` stores the complete task object before we remove it
- Without saving `task` first, we'd lose the task data after removing it!

```javascript
setTasks(prev => ({
  ...prev,
  [source.droppableId]: newColumn
}))
```

**Lines 83-86:** Update state with the reordered array

```javascript
} else {
  // Moving between different columns
```

**Line 87:** If moving to a different column

```javascript
const newSourceColumn = Array.from(sourceColumn)
newSourceColumn.splice(source.index, 1)

const newDestColumn = Array.from(destColumn)
newDestColumn.splice(destination.index, 0, task)
```

**Lines 89-93:** Creating new arrays for both columns
- Remove task from source column
- Add task to destination column

```javascript
setTasks(prev => ({
  ...prev,
  [source.droppableId]: newSourceColumn,
  [destination.droppableId]: newDestColumn
}))
```

**Lines 95-99:** Update state for both columns

### The Return Statement - JSX to Render

```javascript
return (
```

**Line 103:** Every React component must return JSX (or null)

```javascript
<div className="app">
```

**Line 104:** Root div
- `className` is JSX syntax for `class` (because `class` is a reserved word in JavaScript)

```javascript
<header className="app-header">
  <h1>Kanban Board</h1>
  <AddTaskForm onAddTask={addTask} />
</header>
```

**Lines 105-108:**
- `<header>` → Semantic HTML element
- `<h1>` → Heading
- `<AddTaskForm onAddTask={addTask} />` → Using our custom component
  - `onAddTask={addTask}` → Passing the `addTask` function as a prop
  - Props are how parent components pass data to child components

```javascript
<DragDropContext onDragEnd={onDragEnd}>
```

**Line 110:** Wrapping the board in DragDropContext
- Required for drag-and-drop to work
- `onDragEnd={onDragEnd}` → Tells it what function to call when drag ends

```javascript
<div className="board">
  <Column
    id={COLUMNS.TODO}
    title="To Do"
    tasks={tasks[COLUMNS.TODO]}
    onDeleteTask={deleteTask}
  />
```

**Lines 111-117:** Creating the first column
- `id={COLUMNS.TODO}` → Prop: `id="todo"`
- `title="To Do"` → Prop: the display title
- `tasks={tasks[COLUMNS.TODO]}` → Prop: the array of tasks for this column
- `onDeleteTask={deleteTask}` → Prop: function to call when deleting

**Lines 118-123 and 124-129:** Same pattern for "Doing" and "Done" columns

```javascript
export default App
```

**Line 136:** Makes `App` available for import in other files (like `main.jsx`)

---

## 4. src/components/AddTaskForm.jsx

```javascript
import { useState } from 'react'
import './AddTaskForm.css'
```

**Lines 1-2:** Imports - we need `useState` to track the input text

```javascript
function AddTaskForm({ onAddTask }) {
```

**Line 4:** Component that receives `onAddTask` as a prop
- Parent component (App) passes a function that we'll call when form is submitted

```javascript
const [taskText, setTaskText] = useState('')
```

**Line 5:** State to track what user types
- Initial value is empty string `''`
- `taskText` is the current value
- `setTaskText` updates it

```javascript
const handleSubmit = (e) => {
```

**Line 7:** Function to handle form submission
- `e` is the **event object** (contains info about what happened)

```javascript
e.preventDefault()
```

**Line 8:** Prevents default form behavior
- Normally, submitting a form reloads the page
- `preventDefault()` stops that so we can handle it ourselves

```javascript
if (taskText.trim() !== '') {
  onAddTask(taskText)
  setTaskText('')
}
```

**Lines 9-12:**
- Check if input isn't empty
- Call `onAddTask(taskText)` → This calls the `addTask` function in App.jsx
- `setTaskText('')` → Clear the input field

```javascript
return (
  <form className="add-task-form" onSubmit={handleSubmit}>
```

**Lines 15-16:** JSX form
- `onSubmit={handleSubmit}` → Calls our function when form is submitted (Enter key or button click)

```javascript
<input
  type="text"
  className="task-input"
  placeholder="Enter a new task..."
  value={taskText}
  onChange={(e) => setTaskText(e.target.value)}
/>
```

**Lines 17-23:** Input element
- `type="text"` → Text input
- `value={taskText}` → Controlled component - value comes from state
- `onChange={(e) => setTaskText(e.target.value)}` → Updates state when user types
  - `e.target` → The input element
  - `e.target.value` → What the user typed
  - Updates `taskText` state

**Controlled Component:** React controls the input's value. When state changes, input updates. When user types, state updates. This creates a "two-way binding."

```javascript
<button type="submit" className="add-btn">
  Add Task
</button>
```

**Lines 24-26:** Submit button
- `type="submit"` → Submits the form when clicked

```javascript
export default AddTaskForm
```

**Line 31:** Makes component exportable

---

## 5. src/components/Column.jsx

```javascript
import { Droppable } from 'react-beautiful-dnd'
import TaskCard from './TaskCard'
import './Column.css'
```

**Line 1:** `Droppable` makes an area where tasks can be dropped
**Line 2:** Importing `TaskCard` component we'll use inside

```javascript
function Column({ id, title, tasks, onDeleteTask }) {
```

**Line 5:** Component receives four props:
- `id` → Column identifier (`'todo'`, `'doing'`, `'done'`)
- `title` → Display title
- `tasks` → Array of task objects
- `onDeleteTask` → Function to delete tasks

```javascript
return (
  <div className="column">
    <h2 className="column-title">{title}</h2>
```

**Lines 7-8:** Basic structure - div and heading showing the title

```javascript
<Droppable droppableId={id}>
```

**Line 9:** Makes this column a drop zone
- `droppableId={id}` → Unique ID for this drop zone

```javascript
{(provided, snapshot) => (
```

**Line 10:** **Render Props Pattern**
- `Droppable` uses a function as children (called a "render prop")
- `provided` → Object with refs and props needed for drag-and-drop
- `snapshot` → Info about current drag state

```javascript
<div
  ref={provided.innerRef}
  {...provided.droppableProps}
```

**Lines 11-13:**
- `ref={provided.innerRef}` → Attaches React ref so library can track this element
- `{...provided.droppableProps}` → **Spread operator** - adds all properties from `provided.droppableProps` to this div
  - This might add things like `data-rbd-droppable-id` for the library to work

```javascript
className={`task-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
```

**Line 14:** Dynamic className
- Template literal (backticks) for string interpolation
- Adds `'dragging-over'` class when something is being dragged over this column
- This allows CSS styling during drag

```javascript
{tasks.length === 0 ? (
  <div className="empty-column">No tasks</div>
) : (
```

**Lines 16-17:** **Ternary operator** (if-else shorthand)
- `tasks.length === 0` → Check if array is empty
- `?` → If true, show "No tasks"
- `:` → If false, continue below

```javascript
tasks.map((task, index) => (
```

**Line 19:** **Array.map()** - Creates a new array by transforming each item
- Goes through each task in the array
- `(task, index)` → Current task object and its position in array
- Returns JSX for each task

```javascript
<TaskCard
  key={task.id}
  task={task}
  index={index}
  onDelete={() => onDeleteTask(id, task.id)}
/>
```

**Lines 20-25:**
- `key={task.id}` → **Required in React** - unique identifier for list items (helps React track changes)
- `task={task}` → Pass the task object
- `index={index}` → Pass the position (needed for drag-and-drop)
- `onDelete={() => onDeleteTask(id, task.id)}` → Arrow function that calls parent's delete function with column ID and task ID
  - Why arrow function? So we can pass both `id` and `task.id`

```javascript
{provided.placeholder}
```

**Line 28:** Required by react-beautiful-dnd
- Creates a placeholder element during drag
- Prevents layout shift

```javascript
export default Column
```

**Line 36:** Export the component

---

## 6. src/components/TaskCard.jsx

```javascript
import { Draggable } from 'react-beautiful-dnd'
import './TaskCard.css'
```

**Line 1:** `Draggable` makes individual tasks draggable

```javascript
function TaskCard({ task, index, onDelete }) {
```

**Line 4:** Component receives:
- `task` → Task object with `id`, `text`, etc.
- `index` → Position in the list (required for Draggable)
- `onDelete` → Function to delete this task

```javascript
return (
  <Draggable draggableId={task.id} index={index}>
```

**Line 6:** Wraps the card in `Draggable`
- `draggableId={task.id}` → Unique ID for this draggable item
- `index={index}` → Position in the list

```javascript
{(provided, snapshot) => (
```

**Line 7:** Render prop pattern again
- Same as `Droppable`, provides drag functionality

```javascript
<div
  ref={provided.innerRef}
  {...provided.draggableProps}
  {...provided.dragHandleProps}
```

**Lines 8-11:**
- `ref={provided.innerRef}` → Ref for drag tracking
- `{...provided.draggableProps}` → Makes the element draggable
- `{...provided.dragHandleProps}` → Makes the element the "handle" you grab to drag

```javascript
className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
```

**Line 12:** Adds `'dragging'` class while being dragged (for styling)

```javascript
<div className="task-content">
  <p className="task-text">{task.text}</p>
```

**Lines 14-15:** Displays the task text
- `{task.text}` → JSX expression - outputs the text property

```javascript
<button
  className="delete-btn"
  onClick={(e) => {
    e.stopPropagation()
    onDelete()
  }}
  aria-label="Delete task"
>
  ×
</button>
```

**Lines 16-25:**
- `onClick={(e) => { ... }}` → Function called when button is clicked
- `e.stopPropagation()` → **Prevents event bubbling**
  - Without this, clicking the button might also trigger drag
  - Stops the event from "bubbling up" to parent elements
- `onDelete()` → Calls the delete function
- `aria-label` → Accessibility label for screen readers

---

## Key JavaScript Concepts Used

### 1. **Arrow Functions**
```javascript
// Regular function
function add(a, b) {
  return a + b
}

// Arrow function (shorter syntax)
const add = (a, b) => a + b
```

### 2. **Template Literals**
```javascript
// Old way
const message = "Hello, " + name

// Template literal (with backticks)
const message = `Hello, ${name}`
```

### 3. **Destructuring**
```javascript
// Instead of:
const tasks = props.tasks
const title = props.title

// We do:
const { tasks, title } = props
```

### 4. **Spread Operator**
```javascript
const arr1 = [1, 2, 3]
const arr2 = [...arr1, 4]  // [1, 2, 3, 4]

const obj1 = { a: 1, b: 2 }
const obj2 = { ...obj1, c: 3 }  // { a: 1, b: 2, c: 3 }
```

### 5. **Array Methods**
- `.map()` → Transform each item
- `.filter()` → Keep items that match condition
- `.find()` → Find first matching item

### 6. **Ternary Operator**
```javascript
// Instead of:
let message
if (isLoggedIn) {
  message = "Welcome!"
} else {
  message = "Please log in"
}

// We do:
const message = isLoggedIn ? "Welcome!" : "Please log in"
```

---

## React Concepts Summary

### **Components**
Reusable pieces that return JSX. Like functions, but for UI.

### **Props**
Data passed from parent to child component. Read-only.

### **State (useState)**
Data that can change. When state changes, component re-renders.

### **Effects (useEffect)**
Run code at specific times:
- `[]` → Run once on mount
- `[variable]` → Run when variable changes

### **JSX**
HTML-like syntax in JavaScript. Gets converted to real HTML.

### **Keys**
Unique identifiers for list items. Help React track changes efficiently.

---

## How Data Flows

1. **User types in input** → `AddTaskForm` updates its state
2. **User submits form** → Calls `onAddTask` prop
3. **App.jsx receives** → `addTask` function updates `tasks` state
4. **State updates** → React re-renders components
5. **Column components receive** → New tasks array as prop
6. **Tasks display** → `TaskCard` components render

This is **unidirectional data flow** - data flows down through props, events flow up through callbacks.

---

I hope this helps! If you have questions about any specific line, let me know!

