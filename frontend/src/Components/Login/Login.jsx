/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState, useRef } from 'react';
import './login.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Login = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState('Login');
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [showVerificationCode, setShowVerificationCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState(Array(6).fill(''));
  const [resetToken, setResetToken] = useState('');
  const inputRefs = useRef([]);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMatch, setPasswordMatch] = useState(true);
  const [finalpass, setfinalpass] = useState('');
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [showPasswordResetPopup, setShowPasswordResetPopup] = useState(false);

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  useEffect(() => {
    console.log(data);
  }, [data]);

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = url;
    if (currState === 'Login') {
      newUrl += '/api/user/login';
    } else {
      newUrl += '/api/user/register';
    }

    try {
      const response = await axios.post(newUrl, data);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('name', response.data.name);
        localStorage.setItem('id', response.data.id);
        localStorage.setItem('email',response.data.email)

        // Generate and set user logo here
        const userName = response.data.name;
        const firstLetter = userName.charAt(0).toUpperCase();
        localStorage.setItem('userLogo', firstLetter);

        setShowLogin(false);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred during login.');
    }
  };
  

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
  };

  const handleForgotPasswordSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(`${url}/api/user/sendotp`, {
        email: forgotPasswordEmail,
      });

      if (response.data.success) {
        setResetToken(response.data.resetToken);
        setShowForgotPassword(false);
        setShowVerificationCode(true);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      alert('An error occurred while processing your request.');
    }
  };

  const handleVerificationCodeSubmit = async (event) => {
    event.preventDefault();
    try {
      const otpString = verificationCode.join('');
      const response = await axios.post(`${url}/api/user/verifyotp`, {
        email: forgotPasswordEmail,
        otp: otpString,
      });

      if (response.data.success) {
        setShowPasswordResetPopup(true);
        setShowVerificationCode(false);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Verification code error:', error);
      alert('An error occurred during verification.');
    }
  };

  const handleCloseForgotPassword = () => {
    setShowForgotPassword(false);
    setForgotPasswordEmail('');
  };

  const handleOtpChange = (index, value) => {
    const newVerificationCode = [...verificationCode];
    newVerificationCode[index] = value;
    setVerificationCode(newVerificationCode);

    const inputElement = inputRefs.current[index];
    if (inputElement) {
      if (value) {
        inputElement.classList.add('otp-filled');
      } else {
        inputElement.classList.remove('otp-filled');
      }
    }

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleOtpBlur = (index) => {
    const inputElement = inputRefs.current[index];
    if (inputElement && !inputElement.value) {
      inputElement.classList.remove('otp-filled');
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePasswordReset = async (event) => {
    event.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordMatch(false);
      alert("Passwords don't match.");
      return;
    }
    setPasswordMatch(true);

    try {
      const response = await axios.post(`${url}/api/user/changepass`, {
        email: forgotPasswordEmail,
        password: newPassword,
      });

      if (response.data.success) {
        alert("Password reset successful!");
        setShowPasswordResetPopup(false);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error('Password reset error:', error);
      alert('An error occurred during password reset.');
    }
  };


  if (showForgotPassword) {
    return (
      <div className="login-popup">
        <form onSubmit={handleForgotPasswordSubmit} className="login-popup-container">
          <div className="login-title">
            <h2>Forgot Password</h2>
            <img onClick={handleCloseForgotPassword} src={assets.cross_icon} alt="" />
          </div>
          <div className="login-input">
            <input
              type="email"
              placeholder="Email id"
              onChange={(e) => setForgotPasswordEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }

  if (showVerificationCode) {
    return (
      <div className="login-popup">
        <form onSubmit={handleVerificationCodeSubmit} className="login-popup-container">
          <div className="login-title">
            <h2>Enter Verification Code</h2>
            <img onClick={() => setShowVerificationCode(false)} src={assets.cross_icon} alt="" />
          </div>
          <div className="otp-input-container">
            {verificationCode.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                onBlur={() => handleOtpBlur(index)} // Add blur event handler
                ref={(input) => (inputRefs.current[index] = input)}
                className="otp-input"
              />
            ))}
          </div>
          <button type="submit">Verify OTP</button>
        </form>
      </div>
    );
  }


  if (showPasswordResetPopup) {
    return (
      <div className="login-popup">
        <form onSubmit={handlePasswordReset} className="login-popup-container">
          <div className="login-title">
            <h2>Reset Password</h2>
            <img onClick={() => setShowPasswordResetPopup(false)} src={assets.cross_icon} alt="" />
          </div>
          <div className="login-input">
            <input
              type="password"
              placeholder="New Password"
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="button" onClick={handlePasswordReset}>Reset Password</button>
          {!passwordMatch && <p style={{ color: 'red' }}>Passwords don't match.</p>}
        </form>
      </div>
    );
  }
  

  return (
    <div className="login-popup">
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin()} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-input">
          {currState === 'Login' ? (
            <></>
          ) : (
            <input name="name"onChange={onChangeHandler} value={data.name} type="text" placeholder="Full Name" required />
          )}
          <input name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder="Email id" required />
          <input name="password" onChange={onChangeHandler} value={data.password} type="password" placeholder="Password" required />
        </div>
        <a className="forgot" onClick={handleForgotPassword}>
          forgot password?
        </a>
        <button type="submit">{currState === 'Sign Up' ? 'create account' : 'Login'}</button>
        <div className="login-condition"></div>
        {currState === 'Login' ? (
          <p>
            Create a new Account? <span onClick={() => setCurrState('Sign Up')}>Click Here</span>
          </p>
        ) : (
          <p>
            Already have an Account? <span onClick={() => setCurrState('Login')}>Login Here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;