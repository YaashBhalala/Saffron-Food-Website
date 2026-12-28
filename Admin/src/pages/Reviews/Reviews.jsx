/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import './Reviews.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const Users = ({ url }) => {
    const [users, setUsers] = useState([]);

    // Fetch users' list from the API
    const fetchList = async () => {
        try {
            const response = await axios.get(`${url}/api/order/list`);
            console.log(response.data);
            if (response.data.success) {
                setUsers(response.data.data);
            } else {
                toast.error('Error fetching users');
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Error fetching users');
        }
    };
    const remove = async (orderId) => { // Change to orderId
        try {
            const response = await axios.post(`${url}/api/order/removerating`, { order: orderId }); // Change id to order
            if (response.data.success) {
                toast.success(response.data.message);
                // Assuming you want to update the users array to reflect the removed review
                setUsers((prevUsers) =>
                    prevUsers.map((user) => ({
                        ...user,
                        items: user.items.map((item) =>
                            item._id === orderId ? { ...item, rating: null, review: null } : item
                        ),
                    }))
                );
            } else {
                toast.error('Error removing review');
            }
        } catch (error) {
            console.error('Error removing review:', error);
            toast.error('Error removing review');
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span key={i} className={`star ${i <= rating ? 'filled' : ''}`}>
                    &#9733;
                </span>
            );
        }
        return stars;
    };

    return (
        <div className="list add flex-col">
            <p>All reviews List is Here</p>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Name</b>
                    <b>Order Details</b>
                    <b>Ratings</b>
                    <b>Reviews</b>
                    <b>Remove</b>
                </div>

                {users.map((user, index) => {
                    return (
                        <div key={user._id} className="list-table-format">
                            <p>
                                {user.address.name}
                            </p>

                            {user.items && user.items.length > 0 ? (
                                user.items.map((order, orderIndex) => {
                                    return (
                                        <div key={orderIndex}>
                                            <p>
                                                {order.name} x {order.quantity}
                                            </p>
                                        </div>
                                    );
                                })
                            ) : (
                                <p>No orders available</p>
                            )}

                            <p>{user.rating ? renderStars(user.rating) : 'No rating'}</p>
                            <p>{user.review ? user.review : 'No review'}</p>

                            <p onClick={() => remove(user._id)} className="cursor">
                                x
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Users;