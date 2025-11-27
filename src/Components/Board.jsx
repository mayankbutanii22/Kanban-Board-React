import React from 'react';
import styles from './Board.module.css';
import Column from './Column.jsx';
import TaskForm from './TaskForm.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { moveTask } from '../Redux/actions';

export default function Board(){
  const board = useSelector(s => s.board);
  const dispatch = useDispatch();

  const onDropToColumn = (columnId, e)=>{
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/taskId');
    const sourceColumnId = e.dataTransfer.getData('text/sourceColumnId');
    if(!taskId) return;
    dispatch(moveTask({ taskId, fromColumnId: sourceColumnId, toColumnId: columnId }));
  };

  return (
    <div>
      <div className={styles.topRow}>
        <TaskForm />
      </div>

      <div className={styles.board}>
        {board.columns.map(col => (
          <div 
            key={col.id}
            className={styles.columnWrapper}
            onDragOver={(e)=>e.preventDefault()}
            onDrop={(e)=>onDropToColumn(col.id,e)}
          >
            <Column column={col} />
          </div>
        ))}
      </div>
    </div>
  );
}
