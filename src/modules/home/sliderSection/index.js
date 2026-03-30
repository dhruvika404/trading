'use client';
import React, { useState } from 'react';
import styles from './sliderSection.module.scss';
import { motion, AnimatePresence } from 'framer-motion';

const CARDS_DATA = [
    {
        id: 1,
        quote: `"An Incredible Experience That Changed My Perspective On Industry Trends."`,
        desc: `The insights I gained from the speakers were invaluable. The networking opportunities allowed me to connect with industry leaders. I highly recommend attending if you want to stay ahead of the curve.`,
        name: "Brooklyn Simmons",
        role: "Marketing Manager",
        image: "/assets/images/profile1.png",
    },
    {
        id: 2,
        quote: `"An Incredible Experience That Changed My Perspective On Industry Trends."`,
        desc: `The insights I gained from the speakers were invaluable. The networking opportunities allowed me to connect with industry leaders. I highly recommend attending if you want to stay ahead of the curve.`,
        name: "Wade Warren",
        role: "Software Engineer",
        image: "/assets/images/profile2.png",
    },
    {
        id: 3,
        quote: `"An Incredible Experience That Changed My Perspective On Industry Trends."`,
        desc: `The insights I gained from the speakers were invaluable. The networking opportunities allowed me to connect with industry leaders. I highly recommend attending if you want to stay ahead of the curve.`,
        name: "Esther Howard",
        role: "Product Designer",
        image: "/assets/images/profile3.png",
    },
    {
        id: 4,
        quote: `"An Incredible Experience That Changed My Perspective On Industry Trends."`,
        desc: `The insights I gained from the speakers were invaluable. The networking opportunities allowed me to connect with industry leaders. I highly recommend attending if you want to stay ahead of the curve.`,
        name: "Cameron Williamson",
        role: "Data Analyst",
        image: "/assets/images/profile4.png",
    }
];

const COLORS = ['#9fdcfe', '#2faaf5', '#1b9af0', '#0f8ced'];

export default function SliderSection() {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState(1);

    const handleNext = () => {
        setDirection(1);
        setStep((prev) => prev + 1);
    };

    const handlePrev = () => {
        setDirection(-1);
        setStep((prev) => prev - 1);
    };

    const getVisibleCards = () => {
        const visible = [];
        for (let i = 0; i < CARDS_DATA.length; i++) {
            const absoluteIndex = step + i;
            const dataIndex = ((absoluteIndex % CARDS_DATA.length) + CARDS_DATA.length) % CARDS_DATA.length;
            visible.push({
                ...CARDS_DATA[dataIndex],
                slideIndex: i,
                uniqueKey: `${CARDS_DATA[dataIndex].id}-${absoluteIndex}`
            });
        }
        return visible;
    };

    const visibleCards = getVisibleCards();

    const cardVariants = {
        initial: (custom) => ({
            opacity: 0,
            x: custom.direction > 0 ? custom.slideIndex * 24 + 100 : -200,
            y: custom.direction > 0 ? -custom.slideIndex * 24 - 100 : 0,
            scale: custom.direction > 0 ? 0.9 : 1.1
        }),
        animate: (custom) => ({
            opacity: 1,
            x: custom.slideIndex * 24,
            y: -custom.slideIndex * 24,
            zIndex: 10 - custom.slideIndex,
            scale: 1,
            backgroundColor: COLORS[custom.slideIndex] || COLORS[COLORS.length - 1],
            transition: {
                type: "spring",
                stiffness: 260,
                damping: 25,
                mass: 1,
                backgroundColor: { duration: 0.3 }
            }
        }),
        exit: (custom) => ({
            opacity: 0,
            x: custom.direction > 0 ? -300 : custom.slideIndex * 24 + 100,
            y: custom.direction > 0 ? 0 : -custom.slideIndex * 24 - 100,
            scale: custom.direction > 0 ? 1.1 : 0.9,
            zIndex: custom.direction > 0 ? 10 : 0,
            transition: { duration: 0.3 }
        })
    };

    return (
        <div className={styles.sliderSection}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <h2>
                        Why Attend? Hear
                        from Those Who Did.
                    </h2>
                    <p>
                        Hear from past attendees about their experiences at the conference. event for
                        professionals looking to make a significant impact in their field.
                    </p>
                </div>
                <div className={styles.mobileHide}>
                    <div className={styles.sliderMain}>
                        <div className={styles.cardsWrapper}>
                            <AnimatePresence initial={false} custom={{ direction, slideIndex: 0 }}>
                                {visibleCards.map((card) => {
                                    const i = card.slideIndex;
                                    return (
                                        <motion.div
                                            key={card.uniqueKey}
                                            custom={{ direction, slideIndex: i }}
                                            variants={cardVariants}
                                            initial="initial"
                                            animate="animate"
                                            exit="exit"
                                            className={styles.card}
                                        >
                                            <div className={styles.imageWrapper}>
                                                <img src={card.image} alt={card.name} />
                                            </div>
                                            <div className={styles.content}>
                                                <h3 className={styles.quote}>{card.quote}</h3>
                                                <p className={styles.desc}>{card.desc}</p>
                                                <div className={styles.divider}></div>
                                                <div className={styles.author}>
                                                    <h4 className={styles.name}>{card.name}</h4>
                                                    <span className={styles.role}>{card.role}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>




                        <div className={styles.sticker}>
                            <svg viewBox="0 0 140 140" width="100%" height="100%">
                                <circle cx="70" cy="70" r="70" fill="#0f4eff" />
                                <path id="stickerPath" d="M 70, 20 A 50, 50 0 1, 1 69.9, 20" fill="transparent" />
                                <text fill="white" fontSize="11" fontWeight="bold" letterSpacing="2.5">
                                    <textPath href="#stickerPath" startOffset="0%">
                                        MON OFFER • GRAB THE HAPPY HOUR •
                                    </textPath>
                                </text>

                                {/* Inner smiley */}
                                <path d="M55 55 L55 65" stroke="white" strokeWidth="5" strokeLinecap="round" />
                                <path d="M85 55 L85 65" stroke="white" strokeWidth="5" strokeLinecap="round" />
                                <path d="M48 85 Q70 105 92 85" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>
                    <div className={styles.navControls}>
                        <button className={styles.navBtn} onClick={handlePrev} aria-label="Previous">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button className={styles.navBtn} onClick={handleNext} aria-label="Next">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div className={styles.mobileSliderShow}>
                <div className={styles.flexbox}>
                    {CARDS_DATA.map((card, index) => (
                        <div className={styles.items} key={index} style={{ backgroundColor: COLORS[index % COLORS.length] }}>
                            <div className={styles.image}>
                                <img src={card.image} alt={card.name} />
                            </div>
                            <div className={styles.details}>
                                <h3 className={styles.quote}>{card.quote}</h3>
                                <p className={styles.desc}>{card.desc}</p>
                                <div className={styles.divider}></div>
                                <div className={styles.author}>
                                    <h4 className={styles.name}>{card.name}</h4>
                                    <span className={styles.role}>{card.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
