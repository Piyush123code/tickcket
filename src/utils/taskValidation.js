export const canMoveTask = (from, to) => {
  const validTransitions = {
    'Defined': ['In Progress'],
    'In Progress': ['Done'],
    'Done': []
  };

  return validTransitions[from]?.includes(to) || false;
};

export const getNextValidStatuses = (currentStatus) => {
  const validTransitions = {
    'Defined': ['In Progress'],
    'In Progress': ['Done'],
    'Done': []
  };

  return validTransitions[currentStatus] || [];
};