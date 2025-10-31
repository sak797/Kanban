import { useState, useEffect } from 'react'
import { DragDropContext } from '@hello-pangea/dnd'
import Column from './components/Column'
import AddTaskForm from './components/AddTaskForm'
import './App.css'

const COLUMNS = {
  TODO: 'todo',
  DOING: 'doing',
  DONE: 'done'
}

function App() {
  const [tasks, setTasks] = useState({
    [COLUMNS.TODO]: [],
    [COLUMNS.DOING]: [],
    [COLUMNS.DONE]: []
  })

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('kanbanTasks')
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error)
      }
    }
  }, [])

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('kanbanTasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (taskText) => {
    if (taskText.trim() === '') return

    const newTask = {
      id: Date.now().toString(),
      text: taskText.trim(),
      createdAt: new Date().toISOString()
    }

    setTasks(prev => ({
      ...prev,
      [COLUMNS.TODO]: [...prev[COLUMNS.TODO], newTask]
    }))
  }

  const deleteTask = (columnId, taskId) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].filter(task => task.id !== taskId)
    }))
  }

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result

    // If dropped outside a droppable area
    if (!destination) return

    // If dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    const sourceColumn = tasks[source.droppableId]
    const destColumn = tasks[destination.droppableId]
    const task = sourceColumn.find(t => t.id === draggableId)

    // Moving within the same column
    if (source.droppableId === destination.droppableId) {
      const newColumn = Array.from(sourceColumn)
      newColumn.splice(source.index, 1)
      newColumn.splice(destination.index, 0, task)

      setTasks(prev => ({
        ...prev,
        [source.droppableId]: newColumn
      }))
    } else {
      // Moving between different columns
      const newSourceColumn = Array.from(sourceColumn)
      newSourceColumn.splice(source.index, 1)

      const newDestColumn = Array.from(destColumn)
      newDestColumn.splice(destination.index, 0, task)

      setTasks(prev => ({
        ...prev,
        [source.droppableId]: newSourceColumn,
        [destination.droppableId]: newDestColumn
      }))
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
        <AddTaskForm onAddTask={addTask} />
      </header>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          <Column
            id={COLUMNS.TODO}
            title="To Do"
            tasks={tasks[COLUMNS.TODO]}
            onDeleteTask={deleteTask}
          />
          <Column
            id={COLUMNS.DOING}
            title="Doing"
            tasks={tasks[COLUMNS.DOING]}
            onDeleteTask={deleteTask}
          />
          <Column
            id={COLUMNS.DONE}
            title="Done"
            tasks={tasks[COLUMNS.DONE]}
            onDeleteTask={deleteTask}
          />
        </div>
      </DragDropContext>
    </div>
  )
}

export default App

