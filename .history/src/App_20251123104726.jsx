import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Myphoto from './assets/profilepicture.jpg'



const user ={
  name:"Sofia",
  age:30 

}

 function Myapp(){
  return(
  <div>
    <h1>{user.name}</h1>
    <img src="{Myphoto}" alt="profile picture" width="200px"/>
  </div>
  );

}
export default Myapp;