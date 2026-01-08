import { useState } from 'react'
import Studentlist from './pages/Studentlist'
import Favstudentlist from './pages/Favstudentlist'
import Studentcontext from './Studentcontext'
import { Routes, Route } from "react-router-dom";
function App() {
 
  return (
   
 <Studentcontext>
<Routes>
<Route path ="/" element ={<Studentlist/>}></Route>
<Route path ="/favorites" element ={<Favstudentlist/>}></Route>
</Routes>
 
 </Studentcontext>
  )
}

export default App
