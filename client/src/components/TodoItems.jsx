import React, { useState } from 'react';
import API from '../services/api';

export default function TodoItem({ todo, onUpdate, onDelete }){
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const toggle = async () => {
    const res = await API.put(`/todo/${todo._id}`, { completed: !todo.completed });
    onUpdate(todo._id, res.data);
  };

  const save = async () => {
    const res = await API.put(`/todo/${todo._id}`, { title});
    // console.log(res.data)
    onUpdate(todo._id, res.data);
    setEditing(false);
  };

  const del = async () => {
    await API.delete(`/todo/${todo._id}`);
    onDelete(todo._id);
  };

  return (
    <li className='list-group-item mb-2 d-flex gap-2 justify-content-around align-items-center'>
      <input type="checkbox" className='form-check-input' checked={todo.completed} onChange={toggle} />
      {editing ? <input className='form-control' value={title} onChange={e=>setTitle(e.target.value)} /> : <span style={{textDecoration: todo.completed ? 'line-through' : ''}}>{todo.title}</span>}
      {editing ? <button className='btn btn-outline-success' onClick={save}>Save</button> : <button className='btn btn-outline-info' onClick={()=>setEditing(true)}>Edit</button>}
      <button className='btn btn-outline-warning' onClick={del}>Delete</button>
    </li>
  );
}
