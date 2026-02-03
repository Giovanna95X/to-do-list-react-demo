import { useState } from 'react'

import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Task 1',
      completed: false,
    },
  ])
  const [newTask, setNewTask] = useState('')
  const [listFilter, setListFilter] = useState<'all' | 'active' | 'completed'>('all')
  const handleChangeNewTask = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTask(e.target.value)
  }
  const handleAddTask = () => {
    if (newTask) {
      setTasks([{ id: tasks.length + 1, title: newTask, completed: false }, ...tasks])
      setNewTask('')
    }
  }
  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }
  const handleToggleTask = (id: number) => {
    const completedTask = tasks.find((task) => task.id === id)
    const otherTasks = tasks.filter((task) => task.id !== id)
    const uncompletedTasks = otherTasks.filter((task) => !task.completed)
    if (uncompletedTasks.length > 0) {
      setTasks([...otherTasks, { ...completedTask!, completed: !completedTask!.completed }])
    } else {
      setTasks((tasks) => tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
    }
  }
  const calculateCompletedTasks = () => {
    return tasks.filter((task) => task.completed).length / tasks.length * 100 + '%'
  }

  return (
    <div>
      <h1>To-Do List</h1>
      <div className="bg-bg w-130 rounded-md shadow-md p-4">
        <div className="flex items-center justify-between mb-2">
          <input className="bg-card border border-border rounded-md p-2 mr-4 flex-1" placeholder="Add a new task" value={newTask} onChange={handleChangeNewTask} />
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-hover" onClick={handleAddTask}>Add</button>
        </div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="mr-2">{tasks.filter((task) => !task.completed).length} left</div>
            <div className="statistics-label">{calculateCompletedTasks()} complete</div>
          </div>
          <div className="flex items-center">
            <button className={`filter-button rounded-full mr-2 ${listFilter === 'all' ? 'filter-button-active' : ''}`} onClick={() => setListFilter('all')}>All</button>
            <button className={`filter-button rounded-full mr-2 ${listFilter === 'active' ? 'filter-button-active' : ''}`} onClick={() => setListFilter('active')}>Active</button>
            <button className={`filter-button rounded-full ${listFilter === 'completed' ? 'filter-button-active' : ''}`} onClick={() => setListFilter('completed')}>Completed</button>
          </div>
        </div>
        <div className="flex items-center mb-2">
          <button className="filter-button rounded-md hover:filter-button-hover mr-2">Mark all done</button>
          <button className="filter-button rounded-md hover:filter-button-hover mr-2">Clear completed</button>
          <button className="filter-button rounded-md hover:filter-button-hover">Clear all</button>
        </div>
        <div>
          {tasks.map((task) => (
            <div className={`todo-card mb-2 ${task.completed ? 'completed' : ''}`} key={task.id}>
              <input type="checkbox" className="w-5 h-5" checked={task.completed} onChange={() => handleToggleTask(task.id)} />
              <span>{task.title}</span>
              <div>
                <button className="filter-button rounded-md hover:filter-button-hover mr-2">Edit</button>
                <button className="filter-button rounded-md hover:filter-button-hover" onClick={() => handleDeleteTask(task.id)}>X</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div >
  )
}

export default App
