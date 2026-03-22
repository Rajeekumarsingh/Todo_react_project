import React, { useState } from 'react'

const Todo = () => {
    const [inputData, setInputData] = useState('');
    const [todo, setTodo] = useState([])

    const addTodo = (e)=>{
        e.preventDefault();
        if(inputData === ''){
            alert('input can be blank!!!')
            return
        }

        //add new todo
        setTodo([...todo,inputData])
        setInputData('');
    }
    
    const deleteTodo = (indexToDelete) => {
    const updatedTodo = todo.filter((item, index) => index !== indexToDelete);
    setTodo(updatedTodo);
}

  return (
  <div className="min-h-screen bg-gray-700 flex items-start justify-center">
    
    <div className="w-full max-w-2xl px-4 py-6">
      
      {/* Form */}
      <form 
        className="flex flex-col sm:flex-row gap-2" 
        onSubmit={addTodo}
      >
        <input
          type="text"
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          placeholder="Enter your Task"
          className="flex-1 border-2 px-3 py-2 outline-none rounded-md bg-gray-600"
        />

        <button className="bg-pink-700 text-white px-4 py-2 rounded-md font-bold">
          Add Task
        </button>
      </form>

      {/* Todo List */}
      <div className="mt-6 space-y-3">
        {
          todo.map((item, index) => (
            <div 
              key={index} 
              className="bg-gray border-2 p-3 rounded-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
            >
              <p className=" text-white font-bold text-2xl">
                {item}
              </p>

              <button
                onClick={() => deleteTodo(index)}
                className="bg-red-500 text-white px-3 py-1 rounded-md w-full sm:w-auto"
              >
                Delete
              </button>
            </div>
          ))
        }
      </div>

    </div>
  </div>
)

}

export default Todo