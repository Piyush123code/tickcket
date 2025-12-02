import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import TaskCard from './TaskCard';
import { Circle, Clock, CheckCircle } from 'lucide-react';

const TaskColumn = ({ title, status, tasks, onTaskClick }) => {
  const getColumnIcon = () => {
    switch (status) {
      case 'Defined':
        return <Circle className="h-5 w-5 text-gray-500" />;
      case 'In Progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'Done':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
  };

  const getColumnColor = () => {
    switch (status) {
      case 'Defined':
        return 'border-gray-300 bg-gray-50';
      case 'In Progress':
        return 'border-blue-300 bg-blue-50';
      case 'Done':
        return 'border-green-300 bg-green-50';
    }
  };

  return (
    <div className={`flex-1 min-h-[300px] lg:min-h-0 border-2 rounded-lg ${getColumnColor()}`}>
      <div className="p-3 sm:p-4 border-b border-current border-opacity-20">
        <div className="flex items-center gap-2 mb-2">
          {getColumnIcon()}
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">{title}</h2>
          <span className="bg-white px-2 py-1 rounded-full text-xs sm:text-sm font-medium text-gray-600">
            {tasks.length}
          </span>
        </div>
      </div>
      
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`p-3 sm:p-4 h-full overflow-y-auto transition-colors duration-200 ${
              snapshot.isDraggingOver ? 'bg-blue-50' : ''
            }`}
            style={{ maxHeight: 'calc(100vh - 320px)' }}
          >
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  onClick={() => onTaskClick(task)}
                />
              ))}
              {provided.placeholder}
              {tasks.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📝</div>
                  <p className="text-sm">No {title.toLowerCase()} tasks</p>
                </div>
              )}
            </div>
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default TaskColumn;