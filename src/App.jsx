import { useState } from 'react'
import './App.css'
import Navbar from './Component/navbar/navbar'
import News from './Component/news/news'
import { Route, Routes } from 'react-router-dom'
import NewsDetail from './Component/newsDetail/newsDetail'


function App() {
  const [mood, setMood] = useState(false)

  return (
    <>
      <div className='main-box' style={{ background: mood ? "rgba(178, 178, 178, 0.767)" : "linear-gradient(to bottom, #010943, #030303)", color: mood ? "black" : 'white' }}>
        <Navbar mood={mood} setMood={setMood} />
        <Routes>
          <Route path="/" element={<News />}></Route>
          <Route path="/newsdetail/:id" element={<NewsDetail mood={mood} />}></Route>
        </Routes>
      </div>

    </>
  )
}

export default App
