/* eslint-disable no-unused-vars */
// AppDownload.js
import React, { useEffect, useRef } from 'react';
import './AppDownload.css';
import { assets } from '../../assets/assets';

const AppDownload = () => {
    const appDownloadRef = useRef(null);

    useEffect(() => {
        const appSection = appDownloadRef.current;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Trigger the animation using CSS animation
                        entry.target.style.animation = 'slide-in 1s ease forwards';
                    }
                });
            },
            {
                threshold: 0.2, // Trigger when 20% of the section is visible
            }
        );

        if (appSection) {
            observer.observe(appSection);
        }

        return () => {
            if (appSection) {
                observer.unobserve(appSection);
            }
        };
    },);

    return (
        <section className="app section bd-container" id="app" ref={appDownloadRef}>
            <div className="app__container bd-grid">
                {/* Mobile App Image Section */}
                <div className="app__image-section">
                    <img src={assets.movil_app} alt="Mobile App" className="app__img" />
                </div>

                {/* Text Section with Additional Image */}
                <div className="app__text-section">
                    <header>
                        <span className="section-main_title">App</span>
                        <h2 className="section-subtitle">App is Available</h2>
                    </header>
                    <p className="app__description">
                        Find our application and download it to make reservations, food orders, track deliveries, and much more.
                    </p>
                    <div className="app__stores">
                        <a href="#">
                            <img src={assets.play_store} alt="Download on Google Play" className="app__store" />
                        </a>
                        <a href="#">
                            <img src={assets.app_store} alt="Download on the App Store" className="app__store" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppDownload;