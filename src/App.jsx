import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Board from './Components/Board.jsx';
import Header from './Components/Header.jsx';
import { loadBoardFromStorage } from './Redux/actions';
import './App.css'


export default function App(){
const dispatch = useDispatch();


useEffect(()=>{
dispatch(loadBoardFromStorage());
},[dispatch]);


return (
<div style={{padding:20}}>
<Header />
<Board />
</div>
);
}
