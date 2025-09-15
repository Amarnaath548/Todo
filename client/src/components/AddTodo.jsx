import React, { useState } from 'react'
import API from '../services/api';

const AddTodo = ({onAdd}) => {
    const [title,setTitle]=useState('');

    const submit = async e => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await API.post('/todo', { title });
     await onAdd(res.data);
    setTitle('');
  };

  return (
    <form onSubmit={submit} className='d-flex gap-3 mb-3'>
        <input className='form-control' type="text" value={title} onChange={e=>setTitle(e.target.value)} placeholder='New todo' />
        <button className='btn btn-outline-success' type="submit">Add</button>
    </form>
  )
}

export default AddTodo