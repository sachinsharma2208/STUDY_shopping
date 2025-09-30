import React from 'react';
import '../styles/cart.css';

const Cart = ({item,handleClick}) => {

    const {title,author,price,img} = item;
  return (
    <div className = 'carts'>
        <div className ='image_box'>
            <img src={img} alt="image" />
        </div>
        <div className='details'>
            <p>Title : {title}</p>
            <p>Author : {author}</p>
            <p>Price : {price} Rs</p>

            <button onClick={()=> handleClick(item)}>Add to Cart</button>

        </div>
      
    </div>
  );
};

export default Cart;
