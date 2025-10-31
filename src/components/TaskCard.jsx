import { Draggable } from '@hello-pangea/dnd'
import './TaskCard.css'

function TaskCard({ task, index, onDelete }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
        >
          <div className="task-content">
            <p className="task-text">{task.text}</p>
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
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default TaskCard

