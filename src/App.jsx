import React, { useState } from 'react'
import InputForm from './components/InputForm'
import Vegetables from './components/Vegetables';
import './App.css'

function App() {
  const initialData=[
    {name:"potato" , price:20, quantity: 50, id: 1},
    {name:"onion" , price:10, quantity: 20, id: 2},
  ]
  const [veggieList, setVeggieList]= useState(initialData);
  
  const handleDelete = (id) => {
    setVeggieList(prevList => prevList.filter(veggie => veggie.id !== id));
  };

  const dataSaveHandler=(data)=>{
    const newVeggieData ={...data, id:(new Date().toString())}; //adding date as unique id.
    //add to list
    setVeggieList((prev => [...prev, newVeggieData]));
  };

  return (
    <>
      <h1>Veggie Shop</h1>
      <InputForm onSaveData={dataSaveHandler}/>
      <Vegetables veggieList={veggieList} onDelete={handleDelete}/>
      
        <h1>Total: {veggieList.length}</h1>
      
    </>
  )
}

export default App
