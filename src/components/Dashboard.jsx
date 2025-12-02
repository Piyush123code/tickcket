import React, { useState, useEffect, useMemo } from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import { saveTasks, loadTasks } from '../utils/localStorage';
import { canMoveTask } from '../utils/taskValidation';
import Header from './Header';
import OwnerFilter from './OwnerFilter';
import TaskColumn from './TaskColumn';
import TaskModal from './TaskModal';
import DragDropNotification from './DragDropNotification';
import { Plus } from 'lucide-react';

const Dashboard = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [ownerFilter, setOwnerFilter] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [notification, setNotification] = useState({
    message: '',
    isVisible: false
  });

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = loadTasks();
    setTasks(savedTasks);
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Filter tasks based on search query and owner filter
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = !searchQuery || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesOwner = !ownerFilter || task.owner === ownerFilter;

      return matchesSearch && matchesOwner;
    });
  }, [tasks, searchQuery, ownerFilter]);

  // Categorize filtered tasks by status
  const tasksByStatus = useMemo(() => {
    return {
      'Defined': filteredTasks.filter(task => task.status === 'Defined'),
      'In Progress': filteredTasks.filter(task => task.status === 'In Progress'),
      'Done': filteredTasks.filter(task => task.status === 'Done')
    };
  }, [filteredTasks]);

  const handleTaskSave = (taskData) => {
    if (editingTask) {
      // Update existing task
      setTasks(prev => prev.map(task => 
        task.id === taskData.id ? taskData : task
      ));
      setEditingTask(null);
    } else {
      // Create new task
      setTasks(prev => [...prev, taskData]);
      setIsCreateModalOpen(false);
    }
  };

  const handleTaskClick = (task) => {
    setEditingTask(task);
  };

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    // If dropped outside a droppable area
    if (!destination) {
      return;
    }

    // If dropped in the same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const taskId = draggableId;
    const task = tasks.find(t => t.id === taskId);
    
    if (!task) {
      return;
    }

    const newStatus = destination.droppableId;
    
    // Check if the move is allowed
    if (!canMoveTask(task.status, newStatus)) {
      setNotification({
        message: `Cannot move task from "${task.status}" to "${newStatus}". Check the allowed transitions.`,
        isVisible: true
      });
      return;
    }

    // Update the task status
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    ));
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-gray-50">
        <Header
          user={user}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onLogout={onLogout}
        />

        <OwnerFilter
          tasks={tasks}
          selectedOwner={ownerFilter}
          onOwnerSelect={setOwnerFilter}
        />

        <div className="p-4 sm:p-6">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 h-full">
            {/* Task Columns */}
            <TaskColumn
              title="Defined"
              status="Defined"
              tasks={tasksByStatus['Defined']}
              onTaskClick={handleTaskClick}
            />

            <TaskColumn
              title="In Progress"
              status="In Progress"
              tasks={tasksByStatus['In Progress']}
              onTaskClick={handleTaskClick}
            />

            <TaskColumn
              title="Done"
              status="Done"
              tasks={tasksByStatus['Done']}
              onTaskClick={handleTaskClick}
            />
          </div>
        </div>

        {/* Create Task Button */}
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-blue-600 hover:bg-blue-700 text-white p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 z-40"
          title="Create New Task"
        >
          <Plus className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        {/* Task Modals */}
        <TaskModal
          isOpen={isCreateModalOpen}
          task={null}
          user={user}
          onSave={handleTaskSave}
          onClose={() => setIsCreateModalOpen(false)}
          isEdit={false}
        />

        <TaskModal
          isOpen={!!editingTask}
          task={editingTask}
          user={user}
          onSave={handleTaskSave}
          onClose={() => setEditingTask(null)}
          isEdit={true}
        />
      </div>

      <DragDropNotification
        message={notification.message}
        isVisible={notification.isVisible}
        onClose={() => setNotification({ message: '', isVisible: false })}
      />
    </DragDropContext>
  );
};

export default Dashboard;