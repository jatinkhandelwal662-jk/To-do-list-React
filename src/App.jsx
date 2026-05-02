import React, { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo=()=>{
    const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false, 
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const handleToggleComplete=(id)=>{
    setTodos(
        todos.map((todo) =>
            todo.id === id ? {...todo,completed:!todo.completed }:todo
        )
    );
  };
  
  const handleDelete=(id)=>{
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-4 font-sans">
      
      <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-md h-fit">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">My To-Do List</h1>
        
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
          />
          <button 
            onClick={handleAddTodo} 
            className="px-4 py-2 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600"
          >
            Add Task
          </button>
        </div>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li 
              key={todo.id} 
              className="flex justify-between items-center p-3 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              <span 
                onClick={() => handleToggleComplete(todo.id)}
                className={`flex-1 cursor-pointer transition-colors ${
                  todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
                }`}
              >
                {todo.text}
              </span>
              <button 
                onClick={() => handleDelete(todo.id)} 
                className="px-3 py-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;