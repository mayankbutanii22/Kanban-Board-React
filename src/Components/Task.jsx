import React from 'react';
import styles from './Task.module.css';
import { useDispatch } from 'react-redux';
import { deleteTask, editTask } from '../Redux/actions';

export default function Task({task, columnId}){
  const dispatch = useDispatch();

  const onDragStart = (e)=>{
    e.dataTransfer.setData('text/taskId', task.id);
    e.dataTransfer.setData('text/sourceColumnId', columnId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDelete = ()=>{ 
    if(window.confirm('Delete task?')) dispatch(deleteTask(task.id)); 
  };

  const handleEdit = ()=>{
    const newTitle = prompt('Edit task title', task.title);
    if(newTitle) dispatch(editTask(task.id, newTitle));
  };

  return (
    <div className={styles.task} draggable onDragStart={onDragStart}>
      <div className={styles.content}>
        <strong>{task.title}</strong>
        {task.description && <div className={styles.desc}>{task.description}</div>}
      </div>

      <div className={styles.actions}>
        <button onClick={handleEdit}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}
