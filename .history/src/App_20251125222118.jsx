import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Myphoto from './assets/profilepicture.jpg'


//PROFILE PICTURE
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
    <Veges/>
    <Mybutton/>
    <UserCard name = "Sofia" age ={20}/>
    <UserCard name = "Faim" age = {20}/>
    <MyForm/>
    
  </div>  
  );

}

//MAPS ARRAYS
const products = [
  {title: 'Kales', isFruit: false, id :1},
  {title: 'Managu', isFruit: false, id :2},
  {title: 'Mango', isFruit: true, id :3},
];

function Veges(){
  
    const listitems = products.map(product =>
    <li key={product.id}
    style={{color:product.isFruit?'mangete':'darkgreen'}}>
      {product.title}</li>);

      return(
        <ul>{listitems}</ul>
      );
  
}

//COUNT BUTTON
function Mybutton(){
  const [count, setCount] = useState(0)
  function Handleclick(){
    setCount(count+1);
  }
  return(
    <button onClick={Handleclick}>You clicked {count} times</button>
  );
}

//PROPS FUNCTION
function UserCard({name, age}){
  return(
    <div>
    <h2>Name: {name}</h2>
    <p>Age: {age}</p>
    </div>
    
  )
}
function MyForm(){
const [name, setName] = useState("")

function HandleSubmit(event){
  event.PreventDefault();
    alert(`You submitted${name}`)
  
}
return(
<form onSubmit={HandleSubmit}>
  <label >
    Submit Your Name:
    <input type="text" placeholder="Name" value ={name}
    onChange = {(e) => setName(e.target.value)
    }/>
  </label>
  <button type="submit">Submit</button>
</form>)
}
export default Myapp;