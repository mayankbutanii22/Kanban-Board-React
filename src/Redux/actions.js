import * as types from './types';
import { loadBoard } from './localStorage';
import { v4 as uuidv4 } from 'uuid';


export const addTask = (columnId, title)=>({ type: types.ADD_TASK, payload: { columnId, title, id: uuidv4() } });
export const editTask = (taskId, title)=>({ type: types.EDIT_TASK, payload: { taskId, title } });
export const deleteTask = (taskId)=>({ type: types.DELETE_TASK, payload: { taskId } });
export const moveTask = ({ taskId, fromColumnId, toColumnId })=>({ type: types.MOVE_TASK, payload: { taskId, fromColumnId, toColumnId } });
export const addColumn = (title)=>({ type: types.ADD_COLUMN, payload:{ id: uuidv4(), title } });
export const editColumn = (columnId, title)=>({ type: types.EDIT_COLUMN, payload:{ columnId, title } });
export const deleteColumn = (columnId)=>({ type: types.DELETE_COLUMN, payload:{ columnId } });
export const loadBoardFromStorage = ()=>{
const data = loadBoard();
return { type: types.LOAD_BOARD, payload: data };
};