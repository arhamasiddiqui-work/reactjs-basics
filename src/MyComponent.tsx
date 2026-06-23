import React, { useState } from "react";

function MyComponent() {
  const [name, setName] = useState("Guest");
  const [quantity, setQuantity] = useState(0);
  const [comment, setComment] = useState("");
  const [payment, setPayment] = useState("");
  const [shipping, setShipping] = useState("Select any one");

  function nameChange(event) {
    setName(event.target.value);
  }
  function quantityChange(e) {
    setQuantity(e.target.value);
  }

  function commentChange(e) {
    setComment(e.target.value);
  }

  function paymentChange(e) {
    setPayment(e.target.value);
  }
  function shippingChange(e) {
    setShipping(e.target.value);
  }

  return (
    <div>
      <input type="text" value={name} onChange={nameChange} />
      <p>Name:{name}</p>

      <input value={quantity} onChange={quantityChange} type="number" />
      <p>Quantity:{quantity}</p>

      <textarea
        value={comment}
        onChange={commentChange}
        placeholder="Add Delivery Instructions!"
      />
      <p>Comment: {comment}</p>

      <select value={payment} onChange={paymentChange}>
        <option value="">Select an option</option>
        <option value="visa">Visa</option>
        <option value="paypal">payPal</option>
        <option value="giftcard">Giftcard</option>
      </select>
      <p>Payment: {payment}</p>

      <label>
        <input
          type="radio"    value={'Pick Up'}
          checked={shipping === "Pick Up"}
          onChange={shippingChange}
        />
        Pick Up
      </label>
      <br />
      <label>
        <input
          type="radio"    value={'Delivery'}
          checked={shipping === "Delivery"}
          onChange={shippingChange}
        />
        Delivery
      </label>
      <p>Shipping:{shipping}</p>
    </div>
  );
}
export default MyComponent;
