import { useState } from 'react'

import './App.css'

function App() {

  return (
    <div>
      <h1>To-Do List</h1>
      <div className="bg-bg w-130 rounded-md shadow-md p-4">
        <div className="flex items-center justify-between mb-2">
          <input className="bg-card border border-border rounded-md p-2 mr-4 flex-1" placeholder="Add a new task" />
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-hover">Add</button>
        </div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="mr-2">left</div>
            <div className="statistics-label">complete</div>
          </div>
          <div className="flex items-center">
            <button className="filter-button rounded-full active:filter-button-active mr-2">All</button>
            <button className="filter-button rounded-full active:filter-button-active mr-2">Active</button>
            <button className="filter-button rounded-full active:filter-button-active">Completed</button>
          </div>
        </div>
        <div className="flex items-center mb-2">
          <button className="filter-button rounded-md hover:filter-button-hover mr-2">Mark all done</button>
          <button className="filter-button rounded-md hover:filter-button-hover mr-2">Clear completed</button>
          <button className="filter-button rounded-md hover:filter-button-hover">Clear all</button>
        </div>
        <div>
          <div className="todo-card">
            <input type="checkbox" className="w-5 h-5" />
            <span>Task 1</span>
            <div>
              <button className="filter-button rounded-md hover:filter-button-hover mr-2">Edit</button>
              <button className="filter-button rounded-md hover:filter-button-hover">X</button>
            </div>
          </div>
        </div>
      </div>
    </div >
  )
}

export default App
