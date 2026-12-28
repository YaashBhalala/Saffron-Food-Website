/* eslint-disable no-unused-vars */
import React, { useEffect,useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    useEffect(() => {
        window.scrollTo(0, 0); // Ensures page loads at the top
    }, []);
    const { cartItems, food_list, addFromCart, minsFromCart, removeFormCart, getTotalCartAmount, url, token } = useContext(StoreContext);
    const navigate = useNavigate();

    const handleCheckout = () => {
        const totalItems = getTotalCartAmount();
        if (!token) {
            alert('Please log in to proceed to checkout.');
        } else if (totalItems === 0) {
            alert('Please add items to your cart before proceeding to checkout.');
        } else {
            navigate('/order');
        }
    };

    return (
        <div className='cart'>
            <div className="cart-items">
                <div className="cart-items-title">
                    <p>Items</p>
                    <p>Title</p>
                    <p>Price</p>
                    <p>Quantity</p>
                    <p>Total</p>
                    <p>Add</p>
                    <p>Min</p>
                    <p>Remove</p>
                </div>
                <br />
                <hr />
                {food_list.map((item) => {
                    if (cartItems[item._id] > 0) {
                        return (
                            <div key={item._id}>
                                <div className='cart-items-title cart-items-item'>
                                    <img src={url + "/images/" + item.image} alt="" />
                                    <p>{item.name}</p>
                                    <p>₹{item.price}</p>
                                    <p>{cartItems[item._id]}</p>
                                    <p>₹{item.price * cartItems[item._id]}</p>
                                    <p onClick={() => addFromCart(item._id)} className='plus'>+</p>
                                    <p onClick={() => minsFromCart(item._id)} className='min'>-</p>
                                    <p onClick={() => removeFormCart(item._id)} className='cross'>x</p>
                                </div>
                                <hr />
                            </div>
                        );
                    }
                    return null; // Explicitly return null if no items found
                })}
            </div>
            <div className="cart-bottom">
                <div className="cart-total">
                    <h2>Cart Totals</h2>
                    <div>
                        <div className="cart-total-details">
                            <p>SubTotal</p>
                            <p>₹{getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <p>Delivery Fee</p>
                            <p>₹{getTotalCartAmount() === 0 ? 0 : 50}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <b>Total</b>
                            <b>₹{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 50}</b>
                        </div>
                    </div>
                    <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
                </div>
                <div className="cart-promocode">
                    <p>IF You have a Promocode, Enter it here</p>
                    <div className="cart-promocode-input">
                        <input type="text" placeholder='promo code' />
                        <button>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;
