import React from 'react';
import './App.css';
import { RouterProvider } from 'react-router-dom';
import { myRouter } from './Router';

function App() {
  return (
    <div className="App">
      <RouterProvider router={myRouter} />
    </div>
  );
}

export default App;
