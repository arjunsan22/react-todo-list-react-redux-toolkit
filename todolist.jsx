import React, { useEffect, useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { fetchTodos,addTodo,deleteTodo } from './todoSlice'
import './todolist.css'

const todolist = () => {
    const dispatch= useDispatch();
    const [newTodo, setNewTodo]= useState('')
    const {todos,loading,error} =useSelector((state)=> state.todos)

    useEffect(()=>{
        dispatch(fetchTodos())
    },[dispatch]) //[] empty dep array also ok works fine but use dispatch inside to avoids warnings about missing dependencies

const handleAdd=()=>{

    if(newTodo.trim() ==='') return;
    dispatch(addTodo({title:newTodo}))
    setNewTodo('');
}

const handleDelete=(id)=>{
    dispatch(deleteTodo(id))
}

if(loading) return <p>Loading todos......</p>

if(error) return <p>Error:{error}</p>

return (
    <div className='main'>
    
      <h1>Todos with Redux Toolkit + createAsyncThunk</h1> 
    
        <div className='inner'>
    
            <input type="text" 
                value={newTodo}
                onChange={(e)=> setNewTodo(e.target.value)}
                placeholder='Enter new todo'
            />
    
            <button onClick={handleAdd}>Add todo</button>
    
        </div>    
    <ul>
        {todos.map((todo)=>(
            <li key={todo.id}>{todo.title}
            <button onClick={()=>handleDelete(todo.id)}>❌</button>
            </li>
           
        ))}

    </ul>
    </div>
  )
}

export default todolist
