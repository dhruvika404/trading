'use client';
import React from 'react';
import styles from './powerfulTracks.module.scss';
import { motion } from 'framer-motion';

const trackImage = '/assets/images/trading.png';
const web3Image = '/assets/images/web3.png';
const forexImage = '/assets/images/forex.png';
const ecommerceImage = '/assets/images/e-commerce.png';
const digitalImage = '/assets/images/marketing.png';
const elearningImage = '/assets/images/e-learning.png';

const tracks = [
    {
        title: 'Trading',
        description: 'Live trading sessions, strategies, technical analysis, and market insights from top traders.',
        image: trackImage,
    },
    {
        title: 'Web3 & DeFi',
        description: 'Blockchain innovation, decentralized finance, token ecosystems, and the future of Web3.',
        image: web3Image,
    },
    {
        title: 'Forex Markets',
        description: 'Global macro trends, institutional trading strategies, and professional forex trading insights.',
        image: forexImage,
    },
    {
        title: 'E-Commerce',
        description: 'Scaling online businesses, marketplace strategies, and global e-commerce growth.',
        image: ecommerceImage,
    },
    {
        title: 'Digital Marketing',
        description: 'Growth strategies, paid advertising, performance marketing, and brand building.',
        image: digitalImage,
    },
    {
        title: 'E-Learning & Education',
        description: 'Building digital courses, online academies, and the future of education technology.',
        image: elearningImage,
    },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.6, ease: "easeOut" } 
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

export default function PowerfulTracks() {
    return (
        <section className={styles.powerfulTracks}>
            <div className={styles.whitebackground}>
                <motion.div 
                    className={styles.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <motion.h2 variants={fadeInUp}>
                        6 Powerful Tracks. One Unforgettable Stage
                    </motion.h2>
                    <motion.p variants={fadeInUp}>
                        Explore a powerful lineup of sessions designed to cover the most influential sectors of the modern digital economy.
                    </motion.p>
                </motion.div>
                
                <motion.div 
                    className={styles.grid}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    {tracks.map((track, index) => (
                        <motion.div 
                            className={styles.items} 
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        >
                            <div className={styles.content}>
                                <h3>{track.title}</h3>
                                <p>{track.description}</p>
                            </div>
                            <div className={styles.image}>
                                <img src={track.image} alt={track.title} />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
