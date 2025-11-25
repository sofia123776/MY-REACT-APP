import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Myphoto from './assets/profilepicture.jpg'



const user ={
  name:"Sofia",
  age:30, 
  imageUrl:"src/assets/profilepicture.jpg",
  imageSize:90,

}

 function Myapp(){
  return(
  <div>
    <h1>{user.name}</h1>
    <img src={user.imageUrl} alt="profile picture" style={{

      width:user.imageSize,
      height:user.imageSize,
    }}/>
  </div>
  );

}
export default Myapp;