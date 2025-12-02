import React from 'react';
import { Users, ChevronLeft, ChevronRight } from 'lucide-react';

const OwnerFilter = ({ tasks, selectedOwner, onOwnerSelect }) => {
  const [showScrollButtons, setShowScrollButtons] = React.useState(false);
  const scrollContainerRef = React.useRef(null);

  const owners = Array.from(new Set(tasks.map(task => task.owner)));

  React.useEffect(() => {
    const checkScroll = () => {
      const container = scrollContainerRef.current;
      if (container) {
        setShowScrollButtons(container.scrollWidth > container.clientWidth);
      }
    };

    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [owners]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 200;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (owners.length === 0) return null;

  return (
    <div className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <Users className="h-5 w-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 hidden sm:inline">Filter by Owner:</span>
          <span className="text-sm font-medium text-gray-700 sm:hidden">Filter:</span>
        </div>

        <div className="flex items-center gap-2 flex-1">
          {showScrollButtons && (
            <button
              onClick={() => scroll('left')}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <ChevronLeft className="h-4 w-4 text-gray-500" />
            </button>
          )}

          <div 
            ref={scrollContainerRef}
            className="flex items-center gap-3 overflow-x-auto scrollbar-hide flex-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <button
              onClick={() => onOwnerSelect(null)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                selectedOwner === null
                  ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
              }`}
            >
              All Tasks
            </button>
            
            {owners.map(owner => (
              <button
                key={owner}
                onClick={() => onOwnerSelect(owner)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  selectedOwner === owner
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
                }`}
              >
                <img
                  src={`https://ui-avatars.com/api/?name=${owner}&background=3B82F6&color=fff&size=24`}
                  alt={owner}
                  className="w-6 h-6 rounded-full"
                />
                {owner}
              </button>
            ))}
          </div>

          {showScrollButtons && (
            <button
              onClick={() => scroll('right')}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <ChevronRight className="h-4 w-4 text-gray-500" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerFilter;