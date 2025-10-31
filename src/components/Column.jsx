import { Droppable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'
import './Column.css'

function Column({ id, title, tasks, onDeleteTask }) {
  return (
    <div className="column">
      <h2 className="column-title">{title}</h2>
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`task-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
          >
            {tasks.length === 0 ? (
              <div className="empty-column">No tasks</div>
            ) : (
              tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  onDelete={() => onDeleteTask(id, task.id)}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default Column

