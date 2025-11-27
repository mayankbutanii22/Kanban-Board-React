import * as types from './types';

const defaultState = {
  columns: [
    { id: 'todo', title: 'To-Do', taskIds: [] },
    { id: 'progress', title: 'In Progress', taskIds: [] },
    { id: 'completed', title: 'Completed', taskIds: [] }
   
  ],
  tasks: {}
};

export default function reducer(state = defaultState, action) {
  switch (action.type) {

  
    case types.LOAD_BOARD: {
      if (action.payload) return action.payload;
      return state;
    }

   
    case types.ADD_TASK: {
      const { columnId, title, id } = action.payload;
      const newTask = { id, title, description: '' };

      return {
        ...state,
        tasks: { ...state.tasks, [id]: newTask },
        columns: state.columns.map(c =>
          c.id === columnId
            ? { ...c, taskIds: [...c.taskIds, id] }
            : c
        )
      };
    }

 
    case types.EDIT_TASK: {
      const { taskId, title } = action.payload;

      return {
        ...state,
        tasks: {
          ...state.tasks,
          [taskId]: { ...state.tasks[taskId], title }
        }
      };
    }

   
    case types.DELETE_TASK: {
      const { taskId } = action.payload;

      const newTasks = { ...state.tasks };
      delete newTasks[taskId];

      return {
        ...state,
        tasks: newTasks,
        columns: state.columns.map(c => ({
          ...c,
          taskIds: c.taskIds.filter(id => id !== taskId)
        }))
      };
    }

    
    case types.MOVE_TASK: {
      const { taskId, fromColumnId, toColumnId } = action.payload;

      if (fromColumnId === toColumnId) return state;

      return {
        ...state,
        columns: state.columns.map(c => {
          if (c.id === fromColumnId)
            return { ...c, taskIds: c.taskIds.filter(id => id !== taskId) };

          if (c.id === toColumnId)
            return { ...c, taskIds: [...c.taskIds, taskId] };

          return c;
        })
      };
    }

   
    case types.ADD_COLUMN: {
      const { id, title } = action.payload;

      return {
        ...state,
        columns: [...state.columns, { id, title, taskIds: [] }]
      };
    }


    case types.EDIT_COLUMN: {
      const { columnId, title } = action.payload;

      return {
        ...state,
        columns: state.columns.map(c =>
          c.id === columnId ? { ...c, title } : c
        )
      };
    }

   
    case types.DELETE_COLUMN: {
      const { columnId } = action.payload;

     
      const updatedColumns = state.columns.filter(c => c.id !== columnId);

      
      const deletedColumn = state.columns.find(c => c.id === columnId);
      const taskIdsToDelete = deletedColumn ? deletedColumn.taskIds : [];

      
      const newTasks = { ...state.tasks };
      taskIdsToDelete.forEach(taskId => delete newTasks[taskId]);

      return {
        ...state,
        columns: updatedColumns,
        tasks: newTasks
      };
    }

    default:
      return state;
  }
}
