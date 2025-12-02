// Task and User type definitions (now as JSDoc comments for better IDE support)

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} owner
 * @property {'Defined' | 'In Progress' | 'Done'} status
 * @property {string} eta
 * @property {string} createdAt
 */

/**
 * @typedef {Object} User
 * @property {string} username
 * @property {string} name
 * @property {string} [avatar]
 */

/**
 * @typedef {Object} AppState
 * @property {User | null} user
 * @property {Task[]} tasks
 * @property {string} searchQuery
 * @property {string | null} ownerFilter
 * @property {boolean} isCreateModalOpen
 * @property {Task | null} editingTask
 */

// Export empty object to make this a module
export {};