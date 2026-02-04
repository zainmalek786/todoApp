import { useState } from 'react'
import React from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

   const deleteTodo = (indexToDelete) => {
   setTodos(
   todos.filter((_,index)=> index !== indexToDelete)
   )}

   const toggleCompleted = (indexToToggle)=>{
    setTodos(
      todos.map((todo,index)=>
        index === indexToToggle ? {...todo, completed:!todo.completed} : todo
        
      )
    )
   }

   const addTodo = (text) => {
 if (input.trim() !== '') {
         
          
           setTodos([...todos, {text:input,completed:false}])
        setInput('')
       
        }
   }

   const editTodo = (indexToEdit) => {
    setInput(todos[indexToEdit].text);
    deleteTodo(indexToEdit);
   }
  return (
    <>
<div className=' min-h-screen  shadow-lg flex rounded-lg items-center justify-center overflow-hidden px-4 bg-slate-300  '>
  <div className="w-full max-w-3xl md:h-150 h-screen rounded-xl shadow-lg p-6 bg-slate-100 shadow-slate-200 grid grid-rows-6  overflow-scroll scrollbar-hidden">


   <div className=' row-start-2 flex max-h-12 justify-between  '>
      <input 
      type="text" 
      className='flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 '
      placeholder='Enter a text'
      value={input}
      onChange={(e) => setInput(e.target.value)}
      />
       <button 
      className=' bg-black  text-white p-1 text-sm rounded-lg  hover:bg-blue-700 transition  '
      onClick={() => addTodo(input)}
      >Add Todo</button>
</div>


<div className="row-start-3 row-span-4 flex justify-center overflow-auto">
  <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-4 flex flex-col">
      <ul className=' space-y-3"'>
      
        
        {todos.map((todo,index)=>(
     
          <li key={index}
          className='flex items-start   justify-between gap-2 bg-amber-100  mt-2 pl-2 rounded-lg hover:bg-amber-200 shadow-md'>
  <div className='flex-1 text-left wrap-break-words'>
    <span
      className={`cursor-pointer wrap-break-word  ${
        todo.completed ? 'line-through text-gray-500' : ''
      }`}
    >
      {todo.text}
    </span>
  </div>



<div className='flex gap-2'>
           <button 
           className=' h-8 w-10  md:text-sm md:px-4 md:py-2 md:h-auto md:w-auto  text-xs   rounded bg-red-500 text-white hover:bg-red-600'
           onClick={()=>deleteTodo(index)} 
           >Delete</button>
          
              <button 
           className=' h-8 w-10  md:text-sm md:px-4 md:py-2 md:h-auto md:w-auto  text-xs   rounded bg-blue-300 text-white hover:bg-blue-400'
           onClick={()=>editTodo(index)} 
           >Edit</button>

           <button
           className={` h-8 w-10  md:text-sm md:px-4 md:py-2 md:h-auto md:w-auto  text-xs rounded ${todo.completed ? 'bg-amber-700 hover:bg-amber-800':'bg-green-500 hover:bg-green-600 '} px-2 py-1 `}
           onClick={()=>toggleCompleted(index)}
           >
           {todo.completed ? 'Undo' :'Done'}
           </button>
</div>
          </li>
          


       ) )}
      </ul>
      </div></div>
      
    </div>
    </div>
 </>
  )
}

export default App







