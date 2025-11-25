import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function Mybutton(){
  return(
  <button>hey there</button>);
}

export  default function Myapp(){
  return( 
    <div>
      <h1 className='avatar'>WELCOME TO MY REACT APP</h1>
      <p>Hello there ,<br />can you please get me that bag</p>
      <Mybutton/>
    </div>
  );
  

}