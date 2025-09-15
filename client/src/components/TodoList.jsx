import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import AddTodo from './AddTodo';
import TodoItem from './TodoItems';
import API from '../services/api';

const TodoList = () => {
  const [todos,setTodos]=useState([]);
  const {logout,user}=useContext(AuthContext);

  const fetchTodos=async () => {
    const res=await API.get('/todo');
    console.log(res.data)
    setTodos(res.data);
  }

  const add=(todos)=>setTodos(pre=>[todos,...pre]);
  const updateOne = (id, data) => setTodos(prev => prev.map(t => t._id === id ? data : t));
  const removeOne = (id) => setTodos(prev => prev.filter(t => t._id !== id));

  useEffect(()=>{fetchTodos()},[])
  return (
    <div className='container '>
      <header className='d-flex  bg-info justify-content-between p-3 mb-3'>
       <h2>{user?.username}'s Todo </h2> 
       <button className='btn btn-danger' onClick={logout}>Logout</button>

      </header>
      <div className='  p-3'>
        <AddTodo onAdd={add}/>
      <ul className='list-group'>
        {todos.map(t => <TodoItem key={t._id} todo={t} onUpdate={updateOne} onDelete={removeOne}/>)}
      </ul>
      </div>
      
    </div>
  )
}

export default TodoList