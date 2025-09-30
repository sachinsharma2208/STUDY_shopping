import React from 'react';
import list from '../list';
import Cart from './Cart';

const Shop = ({handleClick}) => {
  return (
    <section>
        {
            list.map((item) => {
                return <Cart item={item} key={item.id}
                handleClick={handleClick}/>
            })
        }

    </section>
  )
}

export default Shop;
