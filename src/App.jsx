import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './componets/Sidebar'
import Header from './componets/Header'
import Dashboard from './pages/Dashboard'
import Dash2 from './pages/Dash2'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <div className='bg-pink-700'>Hello World</div> */}
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />
          <div className='flex '>
            <Dashboard />
            <Dash2 />
          </div>

        </div>
      </div>
    </>
  )
}

export default App
