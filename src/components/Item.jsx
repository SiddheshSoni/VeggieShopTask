import React, { useState } from 'react'

const Item = (props) => {
    const deleteHandler=()=>{
        if(props.onDelete){
            props.onDelete();
        }
    }
    const [quantity, setQuantity]=useState(props.quantity);
    const [buyQuantity, setBuyQuantity]=useState("");

    const buyQuantityHandler=(e)=> setBuyQuantity(e.target.value);

    function quantityHandler(){
        if(quantity !==0){
            setQuantity((prev)=>{
                return prev - buyQuantity; 
            })
        }
        setBuyQuantity("");
    }

    return (
        <tr>
            <td>{props.name}</td>
            <td>Rs: {props.price}</td>
            <td>{quantity} KGs</td>
            <td><input type="number" value={buyQuantity} onChange={buyQuantityHandler}/> </td>
            <td><button onClick={quantityHandler}>buy</button> </td>
            <td><button onClick={deleteHandler}>Delete</button></td>
        </tr>
    )
}

export default Item