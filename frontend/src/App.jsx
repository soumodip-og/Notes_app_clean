import React from 'react'
import Signup from './pages/SignupPage'
import Login from './pages/LoginPage'
import Home from './pages/HomePage'
import CreateNotes from './pages/CreateNotes'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PublicRoutes from './routes/PublicRoutes'
import PrivetRoutes from './routes/PrivetRoutes'

function App() {
  return (

    <div className='bg-black min-h-screen'>
      <Toaster position='top-rignt' />
      
        <Routes>
          <Route path='/' element={
            <PrivetRoutes>
              <Home />
            </PrivetRoutes>

          } />
          <Route path='/signup' element={
            <PublicRoutes>
              <Signup />
            </PublicRoutes>
          } />
          <Route path='/login' element={
            <PublicRoutes>
              <Login />
            </PublicRoutes>
          } />
          
          <Route path='/createnotes' element={
            <PrivetRoutes>
              <CreateNotes/>
            </PrivetRoutes>
            
          }/>
        </Routes>
      
    </div>
  )
}

export default App
