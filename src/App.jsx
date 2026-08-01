import React from 'react'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import LoveCards from './components/LoveCards'
import Timeline from './components/Timeline'
import GiftBox from './components/GiftBox'
import Gallery from './components/Gallery'
import MemorySlider from './components/MemorySlider'
import BirthdayCake from './components/BirthdayCake'
import BirthdayCelebration from './components/BirthdayCelebration'
import FinalMessage from './components/FinalMessage'

const App = () => {
  return (
    <>

    <Routes>

      <Route path='/' element={<Login/>}/>
      <Route path='/timeline' element={<Timeline/>}/>
      <Route path='/wish' element={<LoveCards/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
      <Route path='/memory-slider' element={<MemorySlider/>}/>
      <Route path='/celebrates' element={<BirthdayCake/>}/>
      <Route path='/birthday-celebration' element={<BirthdayCelebration/>}/>
      <Route path='/gift-box' element={<GiftBox/>}/>
      <Route path='/final-message' element={<FinalMessage/>}/>


    </Routes>

    
    
    
    </>
  )
}

export default App