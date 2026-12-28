/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import './Home.css';
import Header from '../../Components/Header/Header';
import Explore from '../../Components/Explore/Explore';
import Offer from '../../Components/Offer/Offer';
import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay';
import Reviews from '../../Components/Reviews/Reviews';
import AppDownload from '../../Components/AppDownload/AppDownload';

const Home = () => {
    const [category, setCategory] = useState("All");

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            // --- Implement Active Link Highlight ---
            const sections = document.querySelectorAll('section[id]');
            sections.forEach((current) => {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop - 50;
                const sectionId = current.getAttribute('id');

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document
                        .querySelector(`.nav__menu a[href*='${sectionId}']`)
                        ?.classList.add('active-link');
                } else {
                    document
                        .querySelector(`.nav__menu a[href*='${sectionId}']`)
                        ?.classList.remove('active-link');
                }
            });

            // --- Implement Header Background Change ---
            const header = document.getElementById('header');
            if (header) {
                if (scrollY >= 200) {
                    header.classList.add('scroll-header');
                } else {
                    header.classList.remove('scroll-header');
                }
            }

            // --- Implement Scroll-to-Top Visibility ---
            const scrollTopButton = document.getElementById('scroll-top');
            if (scrollTopButton) {
                if (scrollY >= 560) {
                    scrollTopButton.classList.add('show-scroll');
                } else {
                    scrollTopButton.classList.remove('show-scroll');
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    },);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div>
            <Header />
            <Explore />
            <Offer />
            <ExploreMenu category={category} setCategory={setCategory} />
            <FoodDisplay category={category} />
            <Reviews />
            <AppDownload />

            {/* Assuming this is where you'd put the scroll-to-top element */}
            <a
                href="#"
                className="scrolltop"
                id="scroll-top"
                onClick={(e) => {
                    e.preventDefault();
                    scrollToTop();
                }}
            >
                <i className="scrolltop__icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
                    <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" fill="white"/>
                   </svg>
                </i>
            </a>
        </div>
    );
};

export default Home;