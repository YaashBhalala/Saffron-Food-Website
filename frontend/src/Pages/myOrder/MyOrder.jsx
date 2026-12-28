/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from 'react';
import './myOrder.css';
import { StoreContext } from '../../context/Storecontext';
import axios from 'axios';
import { assets } from '../../assets/assets';

const MyOrder = () => {
    const { url, token } = useContext(StoreContext);
    const [data, setData] = useState([]);
    const [isCancelOpen, setIsCancelOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [cancelButtonDisabled, setCancelButtonDisabled] = useState({});
    const [timers, setTimers] = useState({});
    const [isRatingOpen, setIsRatingOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const [selectedOrderIdForRating, setSelectedOrderIdForRating] = useState(null);
    const [showReviewMessage, setShowReviewMessage] = useState(false);
    const [reviewedOrders, setReviewedOrders] = useState(() => {
        const storedReviewed = localStorage.getItem('reviewedOrders');
        return storedReviewed ? JSON.parse(storedReviewed) : {};
    });

    const fetchOrder = async () => {
        try {
            const response = await axios.post(url + "/api/order/userorders", {userid: localStorage.getItem("id")}, { headers: { token } });
            setData(response.data.data || []);
            console.log(data)
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        if (token) {
            fetchOrder();
        }
    }, [token]);

    const cancel_order = async (orderId) => {
        try {
            const response = await axios.post(url + "/api/order/cancel", { order: orderId }, { headers: { token } });
            return response.data.data;
        } catch (error) {
            console.error("Error canceling order:", error);
            return null;
        }
    };

    const update_rating = async (orderId) => {
        try {
            const response = await axios.post(url + "/api/order/updaterating", { order: orderId, Rating: rating, Review: review }, { headers: { token } });
            return response.data.data;
        } catch (error) {
            console.error("Error updating rating:", error);
            return null;
        }
    };

    useEffect(() => {
        const intervalMap = {};
        const storedDisabled = JSON.parse(localStorage.getItem('cancelButtonDisabled')) || {};
        setCancelButtonDisabled(storedDisabled);

        if (Array.isArray(data) && data.length > 0) {
            data.forEach(order => {
                if (order.status === 'Cancelled' || order.status === 'Delivered' || storedDisabled[order._id]) return;

                if (!timers[order._id] && !storedDisabled[order._id]) {
                    setTimers(prevTimers => ({
                        ...prevTimers,
                        [order._id]: 60
                    }));

                    intervalMap[order._id] = setInterval(() => {
                        setTimers(prevTimers => {
                            const newTimers = { ...prevTimers };
                            if (newTimers[order._id] > 1) {
                                newTimers[order._id] -= 1;
                            } else {
                                clearInterval(intervalMap[order._id]);
                                setCancelButtonDisabled(prev => {
                                    const updatedDisabled = { ...prev, [order._id]: true };
                                    localStorage.setItem('cancelButtonDisabled', JSON.stringify(updatedDisabled));
                                    return updatedDisabled;
                                });
                                setTimers(prevTimers => {
                                    const updatedTimers = { ...prevTimers };
                                    delete updatedTimers[order._id];
                                    return updatedTimers;
                                });
                            }
                            return newTimers;
                        });
                    }, 1000);
                }
            });
        }

        return () => {
            Object.keys(intervalMap).forEach(orderId => clearInterval(intervalMap[orderId]));
        };
    }, [data]);

    const handleCancelOrder = (orderId) => {
        setSelectedOrder(orderId);
        setIsCancelOpen(true);
    };

    const handleCancelConfirm = async () => {
        const updatedOrders = await cancel_order(selectedOrder);
        if (updatedOrders) {
            setData(updatedOrders);
        }
        setCancelButtonDisabled(prev => ({ ...prev, [selectedOrder]: true }));
        localStorage.setItem('cancelButtonDisabled', JSON.stringify({ ...cancelButtonDisabled, [selectedOrder]: true }));
        setIsCancelOpen(false);
    };

    const handleCancelClose = () => {
        setIsCancelOpen(false);
    };

    const handleRateFood = (orderId) => {
        setSelectedOrderIdForRating(orderId);
        setIsRatingOpen(true);
    };

    const handleRatingChange = (newRating) => {
        setRating(newRating);
    };

    const handleRatingSubmit = async (orderId) => {
        await update_rating(orderId);
        setReviewedOrders(prev => ({ ...prev, [orderId]: true }));
        localStorage.setItem('reviewedOrders', JSON.stringify({ ...reviewedOrders, [orderId]: true }));
        setIsRatingOpen(false);
        setRating(0);
        setReview("");
        setSelectedOrderIdForRating(null);
        setShowReviewMessage(true);
        setTimeout(() => setShowReviewMessage(false), 1500);
    };

    const handleRatingClose = () => {
        setIsRatingOpen(false);
        setRating(0);
        setSelectedOrderIdForRating(null);
    };

    return (
        <div className='my-orders'>
            <h2>My Orders</h2>
            <div className="container">
                {Array.isArray(data) && data.length > 0 ? (
                    
                    data.map((order) => (
                        <div key={order._id} className='my-orders-order'>
                            <img src={assets.parcel_icon} alt="Parcel Icon" />
                            <p>
                                {order.items.map((item, index) => {
                                    return index === order.items.length - 1
                                        ? `${item.name} x ${item.quantity}`
                                        : `${item.name} x ${item.quantity}, `;
                                })}
                            </p>
                            <p>₹{order.amount}.00</p>
                            <p>Items: {order.items.length}</p>
                            <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                            {order.status === 'Delivered' ? (
                                reviewedOrders[order._id] ? (
                                    <button disabled>Reviewed</button>
                                ) : (
                                    <button onClick={() => handleRateFood(order._id)}>Rate the Food</button>
                                )
                            ) : (
                                <button onClick={fetchOrder}>Track Order</button>
                            )}
                            <div className="cancel-container">
                                <button
                                    onClick={() => handleCancelOrder(order._id)}
                                    disabled={cancelButtonDisabled[order._id] || order.status === 'Cancelled' || order.status === 'Delivered'}
                                >
                                    {order.status === 'Cancelled' ? 'Order Cancelled' : order.status === 'Delivered' ? 'Order Delivered' : 'Cancel Order'}
                                </button>
                                {!cancelButtonDisabled[order._id] && order.status !== 'Cancelled' && order.status !== 'Delivered' && timers[order._id] && (
                                    <span className="timer">{timers[order._id]}s</span>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No orders found</p>
                )}
            </div>

            {isCancelOpen && (
                <div className="cancel-modal">
                    <div className="modal-content">
                        <h3>Are you sure you want to cancel this order?</h3>
                        <div className="modal-buttons">
                            <button onClick={handleCancelConfirm} className="yes-button">Yes</button>
                            <button onClick={handleCancelClose} className="no-button">No</button>
                        </div>
                    </div>
                </div>
            )}

            {isRatingOpen && (
                <div className="rating-modal">
                    <div className="rating-content">
                        <h3>Rate Your Food </h3>
                            <div className="star-rating">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    className={`star ${star <= rating ? 'filled' : ''}`}
                                    onClick={() => handleRatingChange(star)}
                                >
                                    &#9733;
                                </span>
                            ))}
                        </div>
                        <textarea
                            className="review-text"
                            placeholder="Write your review here..."
                            onChange={(e) => setReview(e.target.value)}
                        />
                        <div className="rating-buttons">
                            <button onClick={() => handleRatingSubmit(selectedOrderIdForRating)} className="submit-button">Submit</button>
                            <button onClick={handleRatingClose} className="cancel-button">Cancel</button>
                        </div>
                    </div>
                    </div>
            )}
            <div className={`review-popup ${showReviewMessage ? 'show' : ''}`}>
                <p>Thank you for your review!</p>
            </div>
        </div>
    );
};

export default MyOrder;