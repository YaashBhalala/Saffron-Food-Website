/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useContext } from "react";
import "./Payment.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext"; // Adjust the path to your context file

const FlipkartCheckout = () => {
    useEffect(() => {
        window.scrollTo(0, 0); // Ensures page loads at the top
    }, []);
    const [showCardDetails, setShowCardDetails] = useState(false);
    const [address, setAddress] = useState(null);
    const [loadingAddress, setLoadingAddress] = useState(true);
    const [errorAddress, setErrorAddress] = useState(null);
    const [timeRemaining, setTimeRemaining] = useState(120);
    const [showTimeoutPopup, setShowTimeoutPopup] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("upi"); // Initialize to "upi"
    const [upiId, setUpiId] = useState("");
    const [generatedNumber, setGeneratedNumber] = useState(
        Math.floor(100 + Math.random() * 900)
    );
    const [verificationNumber, setVerificationNumber] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const navigate = useNavigate();
    const { getTotalCartAmount, token, cartItems, url, clearCart,food_list } = useContext(StoreContext);

    useEffect(() => {
        const fetchAddress = async () => {
            try {
                const response = await axios.post(
                    `${url}/api/user/listone`,
                    { userid: localStorage.getItem("id") },
                    { headers: { token } }
                );


                if (response.data.success) {
                    const mockAddress = {
                        name: response.data.address.firstName + " " + response.data.address.lastName,
                        street: response.data.address.street,
                        city: response.data.address.city,
                        state: response.data.address.state,
                        pincode: response.data.address.zipcode,
                    };
                    setAddress(mockAddress);
                } else {
                    alert("Error Fetching address. Please try again.");
                }

                setTimeout(() => {
                    setLoadingAddress(false);
                }, 1000);
            } catch (error) {
                setErrorAddress("Error fetching address.");
                setLoadingAddress(false);
            }
        };

        fetchAddress();
    }, []);


    useEffect(() => {
        let timerId;
        if (timeRemaining > 0) {
            timerId = setTimeout(() => {
                setTimeRemaining(timeRemaining - 1);
            }, 1000);
        } else {
            setShowTimeoutPopup(true);
        }
        return () => clearTimeout(timerId);
    }, [timeRemaining]);

    const handlePaymentOptionClick = (option) => {
        setPaymentMethod(option);
        setShowCardDetails(option === "card");
    };

    const handleClosePopup = () => {
        setShowTimeoutPopup(false);
        setTimeRemaining(120);
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
            .toString()
            .padStart(2, "0")}`;
    };

    const handleGenerateNumber = () => {
        setGeneratedNumber(Math.floor(100 + Math.random() * 900));
    };

    const handlecreditdebit = async () => {
        if (cardNumber != "" || cardNumber != null) {
            let orderItems = [];

        food_list.forEach((item) => {
            console.log(item)
            if (cartItems[item._id] > 0) {
                let itemInfo = { ...item, quantity: cartItems[item._id] };
                orderItems.push(itemInfo);
            }
        });

        let orderData = {
            address: address,
            items: orderItems,
            amount: getTotalCartAmount() + 50,
            payment : "Card"
        };
        

            try {
                const response = await axios.post(`${url}/api/order/place`, orderData, {
                    headers: { token },
                });

                if (response.data.success) {
                    alert("Your order is confirmed!");
                    clearCart();
                    navigate("/myOrder");
                } else {
                    alert("Error placing order. Please try again.");
                }
            } catch (error) {
                console.error("Error placing order:", error);
                alert("An error occurred while placing the order. Please try again.");
            }
        } else {
            alert("Verification number does not match. Please try again.");
        }
    };

    const handlecodOrder = async () => {
        if (Number(verificationNumber) === generatedNumber) {
            let orderItems = [];

        food_list.forEach((item) => {
            console.log(item)
            if (cartItems[item._id] > 0) {
                let itemInfo = { ...item, quantity: cartItems[item._id] };
                orderItems.push(itemInfo);
            }
        });

        let orderData = {
            address: address,
            items: orderItems,
            amount: getTotalCartAmount() + 50,
            payment :"COD"
        };
        

            try {
                const response = await axios.post(`${url}/api/order/place`, orderData, {
                    headers: { token },
                });

                if (response.data.success) {
                    alert("Your order is confirmed!");
                    clearCart();
                    navigate("/myOrder");
                } else {
                    alert("Error placing order. Please try again.");
                }
            } catch (error) {
                console.error("Error placing order:", error);
                alert("An error occurred while placing the order. Please try again.");
            }
        } else {
            alert("Verification number does not match. Please try again.");
        }
    };

    const formatCardNumber = (value) => {
        const numericValue = value.replace(/\D/g, "");
        const formattedValue = numericValue.replace(/(\d{4})(?=\d)/g, "$1 ");
        return formattedValue;
    };

    const handleCardNumberChange = (e) => {
        const formattedValue = formatCardNumber(e.target.value);
        setCardNumber(formattedValue);
    };

    return (
        <div className="checkout-container">
            <div className="left-section">
                <div className="address-section">
                    <h2 className="section-heading">Delivery Address</h2>
                    {loadingAddress && <p>Loading address...</p>}
                    {errorAddress && <p className="error-message">{errorAddress}</p>}
                    {address && (
                        <div className="address-details">
                            <p>
                                <strong>{address.name}</strong>
                            </p>
                            <p>
                                {address.street}
                            </p>
                            <p>
                                {address.city}, {address.state} {address.pincode}
                            </p>
                        </div>
                    )}
                </div>

                <div className="payment-options-section">
                    <h2 className="section-heading">Payment Options</h2>
                    <div className="timer-container">
                        Time Remaining to Complete the Payment:{" "}
                        <span className="timer">{formatTime(timeRemaining)}</span>
                    </div>
                    <div className="payment-options">
                        <div className="payment-option">
                            <input
                                type="radio"
                                id="upi"
                                name="paymentMethod"
                                value="upi"
                                checked={paymentMethod === "upi"}
                                onChange={() => handlePaymentOptionClick("upi")}
                            />
                            <label htmlFor="upi">UPI </label>
                            {paymentMethod === "upi" && (
                                <div className="payment-details upi-payment">
                                    <input
                                        type="text"
                                        placeholder="Enter your UPI ID"
                                        className="payment-input"
                                        value={upiId}
                                        onChange={(e) => setUpiId(e.target.value)}
                                    />
                                    <button className="upi-pay-button">
                                        Pay ₹{getTotalCartAmount() + 50}
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="payment-option">
                            <input
                                type="radio"
                                id="card"
                                name="paymentMethod"
                                value="card"
                                checked={paymentMethod === "card"}
                                onChange={() => handlePaymentOptionClick("card")}
                            />
                            <label htmlFor="card">Credit / Debit / ATM Card</label>
                            {paymentMethod === "card" && (
                                <div className="payment-details card-payment">
                                    <input type="text" placeholder="Enter Card Number" className="payment-input"value={cardNumber} onChange={handleCardNumberChange} maxLength="19" />
                                    <div className="expiry-cvv">
                                        <select className="expiry-select">
                                            <option value="">MM</option>
                                            {[...Array(12).keys()].map((month) => (
                                                <option key={month + 1} value={month + 1}>
                                                    {month + 1}
                                                </option>
                                            ))}
                                        </select>
                                        <select className="expiry-select">
                                            <option value="">YY</option>
                                            {[...Array(10).keys()].map((year) => (
                                                <option key={year + 2020} value={year + 2020}>
                                                    {year + 2020}
                                                </option>
                                            ))}
                                        </select>
                                        <input type="text"placeholder="CVV"className="cvv-input"maxLength="3"pattern="[0-9]{3}"title="CVV must be 3 digits"/>
                                    </div>
                                    <button className="pay-button card-pay-button" onClick={handlecreditdebit}>Pay ₹{getTotalCartAmount() + 50}</button>
                                    <p className="secure-cards">Add and secure cards as per RBI guidelines</p>
                                </div>
                            )}
                        </div>
                        <div className="payment-option">
                            <input type="radio" id="cod" name="paymentMethod" value="cod" checked={paymentMethod === "cod"} onChange={() => handlePaymentOptionClick("cod")}/>
                            <label htmlFor="cod">Cash on Delivery</label>
                            {paymentMethod === "cod" && (
                                <div className="payment-details cod-payment">
                                    <div className="verification-section">
                                        <div className="generated-number">{generatedNumber}</div>
                                        <button className="refresh-button" onClick={handleGenerateNumber}>
                                            Refresh
                                        </button>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Enter Verification Number"
                                        className="payment-input"
                                        value={verificationNumber}
                                        onChange={(e) => setVerificationNumber(e.target.value)}
                                    />
                                    <button className="cod-pay-button" onClick={handlecodOrder}>
                                        Place Order
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="right-section">
                <div className="price-details">
                    <h2>PRICE DETAILS</h2>
                    <div>
                        <div className="cart-total-details">
                            <p>Subtotal</p>
                            <p>₹{getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <p>Delivery Fee</p>
                            <p>₹{50}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <b>Total</b>
                            <b>₹{getTotalCartAmount() + 50}</b>
                        </div>
                    </div>
                </div>
            </div>
            {showTimeoutPopup && (
                <div className="timeout-popup">
                    <div className="popup-content">
                        <h2>Time's Up!</h2>
                        <p>Your payment time has expired. Please try again.</p>
                        <button onClick={handleClosePopup}>Retry</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FlipkartCheckout;