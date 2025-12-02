import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Clock, User, Calendar } from 'lucide-react';

const TaskCard = ({ task, index, onClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Defined':
        return 'bg-gray-100 text-gray-700';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700';
      case 'Done':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`bg-white rounded-lg border border-gray-200 p-3 sm:p-4 cursor-pointer hover:shadow-md hover:border-blue-300 transition-all duration-200 group ${
            snapshot.isDragging ? 'shadow-lg rotate-2 scale-105' : ''
          }`}
          style={{
            ...provided.draggableProps.style,
            transform: snapshot.isDragging 
              ? `${provided.draggableProps.style?.transform} rotate(2deg)` 
              : provided.draggableProps.style?.transform,
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <span className="text-xs font-mono text-gray-500 mb-1 block truncate">{task.id}</span>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 text-sm sm:text-base truncate">
                {task.title}
              </h3>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0 ${getStatusColor(task.status)}`}>
              {task.status}
            </span>
          </div>

          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{task.description}</p>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
              <User className="h-3 w-3 flex-shrink-0" />
              <img
                src={`https://ui-avatars.com/api/?name=${task.owner}&background=3B82F6&color=fff&size=16`}
                alt={task.owner}
                className="w-4 h-4 rounded-full flex-shrink-0"
              />
              <span className="truncate">{task.owner}</span>
            </div>
            
            {task.eta && (
              <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
                <Calendar className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">ETA: {new Date(task.eta).toLocaleDateString()}</span>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
              <Clock className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">Created: {new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;