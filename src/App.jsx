import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";



function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }
  }, [])



  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }


  const handleEdit = (e, id) => {
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos]
    newTodos.splice(index, 1)
    settodos(newTodos)

    let t = todos.filter(i => i.id === id)
    settodo(t[0].todo)
    saveToLS()
  }

  const handleDelete = (e, id) => {
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos]
    newTodos.splice(index, 1)
    settodos(newTodos)
    saveToLS()
  }

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveToLS()
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    settodos(newTodos)
    saveToLS()
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }



  return (
    <>
      <Navbar />
      <div className="md:container m-3 p-3 md:mx-auto md:w-[80vw] rounded-xl md:p-5 bg-violet-200 md:min-h-[80vh]">
        <div className="addtodo my-2">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <div className='flex'>
            <input onChange={handleChange} value={todo} type="text" className='bg-white w-80' />
            <button onClick={handleAdd} disabled={todo.length < 3} className='p-2 text-sm bg-violet-700 hover:bg-violet-950 py-1 disabled:bg-violet-500 cursor-pointer rounded-md text-white mx-4'>Add</button>
          </div>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} name="" id="" /> show finished
        <div className="w-[90%] h-[1px] bg-black m-auto my-3"></div>
        <h2 className='text-lg font-bold'>Your todo</h2>
        <div className="todos">
          {todos.map(item => {

            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-1/2 my-3 justify-between">
              <div className='flex gap-3'>
                <input onChange={handlecheckbox} type="checkbox" name={item.id} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='p-2 text-sm bg-violet-700 hover:bg-violet-950 py-1 rounded-md cursor-pointer text-white mx-2'><FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='p-2 text-sm bg-violet-700 hover:bg-violet-950 py-1 rounded-md cursor-pointer text-white mx-2'><MdDeleteForever /></button>
              </div>
            </div>
          })}

        </div>

      </div>
    </>
  )
}

export default App
