import React from 'react'
import Item from './Item';
const Vegetables = (props) => {
    console.log(props.veggie)
    const handleDelete = (id) => {
        if (props.onDelete) {
            props.onDelete(id);
        }
    }
  return (
    <>
        <ul style={{listStyle:"none"}}>
            <table>
            <tbody>
            {props.veggieList.map((veggie)=>{
                return(
                    <Item
                    key={veggie.id}
                    name={veggie.name}
                    price={veggie.price}
                    quantity={veggie.quantity}
                    onDelete={() => handleDelete(veggie.id)}
                    />
                )
            })}
            </tbody>
            </table>
        </ul>
    </>
  )
}

export default Vegetables;