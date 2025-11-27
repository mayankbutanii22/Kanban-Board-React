import React from 'react';
import styles from './Column.module.css';
import Task from './Task.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, deleteColumn, editColumn } from '../Redux/actions';

export default function Column({column}){
  const tasksById = useSelector(s=>s.board.tasks);
  const dispatch = useDispatch();

  const handleAdd = ()=>{
    const title = prompt('New task title');
    if(title) dispatch(addTask(column.id, title));
  };

  const handleEdit = ()=>{
    const newTitle = prompt('Edit column name', column.title);
    if(newTitle) dispatch(editColumn(column.id, newTitle));
  };

  const handleDelete = ()=>{
    if(window.confirm('Delete column and its tasks?'))
      dispatch(deleteColumn(column.id));
  };

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <h3>{column.title}</h3>

        <div className={styles.controls}>
          <button onClick={handleAdd}>+ Task</button>
          <button onClick={handleEdit}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>

      <div className={styles.taskList}>
        {column.taskIds.map(id => (
          <Task key={id} task={tasksById[id]} columnId={column.id} />
        ))}
      </div>
    </div>
  );
}
