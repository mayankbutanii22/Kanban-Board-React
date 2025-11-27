import React, { useState } from 'react';
import styles from './TaskForm.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../Redux/actions';

export default function TaskForm(){
  const [title,setTitle] = useState('');
  const [columnId,setColumnId] = useState('todo');
  const columns = useSelector(s=>s.board.columns);
  const dispatch = useDispatch();

  const submit = (e)=>{
    e.preventDefault();
    if(!title.trim()) return alert('Enter title');
    dispatch(addTask(columnId, title));
    setTitle('');
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <input 
        placeholder="Task title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <select value={columnId} onChange={(e)=>setColumnId(e.target.value)}>
        {columns.map(c=> <option key={c.id} value={c.id}>{c.title}</option>)}
      </select>

      <button type="submit">Add</button>
    </form>
  );
}
