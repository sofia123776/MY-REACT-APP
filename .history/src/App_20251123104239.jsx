import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



const user ={
  name:"Sofia",
  age:30 

}

 function Myapp(){
  return(
  <div>
    <h1>{user.name}</h1>
  </div>
  );

}
export default Myapp;