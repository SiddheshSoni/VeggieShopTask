import React, { useState } from "react";

const InputForm = (props) => {
  const [veggie, setVeggie] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const veggieHandler = (e) => setVeggie(e.target.value);
  const priceHandler = (e) => setPrice(e.target.value);
  const quantityHandler = (e) => setQuantity(e.target.value);

  const formSubmitHandler = (e) => {
    e.preventDefault();

    const newVeggie = {
      name: veggie,
      price: +price,
      quantity: +quantity,
    };
    props.onSaveData(newVeggie);

    setVeggie("");
    setPrice("");
    setQuantity("");
  };

  return (
    <form id="inpForm" className="form-control" onSubmit={formSubmitHandler}>
      <table>
        <tbody>
          <tr>
            <td>
              <label htmlFor="veggie">Name: </label>
            </td>
            <td>
              <input
                id="veggie"
                name="veggie"
                value={veggie}
                onChange={veggieHandler}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="price">Price: </label>
            </td>
            <td>
              <input
                id="price"
                name="price"
                value={price}
                onChange={priceHandler}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="quantity">Quantity: </label>
            </td>
            <td>
              <input
                id="quantity"
                name="quantity"
                value={quantity}
                onChange={quantityHandler}
              />
            </td>
          </tr>
        </tbody>
      </table>
      <button type="submit">Add To Shop</button>
    </form>
  );
};

export default InputForm;
