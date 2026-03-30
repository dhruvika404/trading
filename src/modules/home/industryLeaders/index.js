'use client'
import React from 'react'
import { motion } from 'framer-motion';
import styles from './industryLeaders.module.scss';

const leaders = [
    {
        name: 'Henry Nguyen',
        role: 'COO, The Fictional Company',
        image: '/assets/images/profile1.png',
    },
    {
        name: 'Sarah Mitchell',
        role: 'CEO, TradeTech Global',
        image: '/assets/images/profile2.png',
    },
    {
        name: 'James Whitfield',
        role: 'Head of Web3, CryptoVerse',
        image: '/assets/images/profile3.png',
    },
    {
        name: 'Aisha Rahman',
        role: 'CFO, Nexus Capital',
        image: '/assets/images/profile2.png',
    },
    {
        name: 'Carlos Vega',
        role: 'CTO, BlockBridge Labs',
        image: '/assets/images/profile3.png',
    },
    {
        name: 'Emily Chen',
        role: 'Director, FX Innovations',
        image: '/assets/images/profile4.png',
    },
];
const leaderssec = [
    {
        name: 'Henry Nguyen',
        role: 'COO, The Fictional Company',
        image: '/assets/images/profile1.png',
    },
    {
        name: 'Sarah Mitchell',
        role: 'CEO, TradeTech Global',
        image: '/assets/images/profile2.png',
    },
    {
        name: 'James Whitfield',
        role: 'Head of Web3, CryptoVerse',
        image: '/assets/images/profile3.png',
    },
    {
        name: 'Aisha Rahman',
        role: 'CFO, Nexus Capital',
        image: '/assets/images/profile4.png',
    },
    {
        name: 'Carlos Vega',
        role: 'CTO, BlockBridge Labs',
        image: '/assets/images/profile5.png',
    },
    {
        name: 'Emily Chen',
        role: 'Director, FX Innovations',
        image: '/assets/images/profile2.png',
    },
];
export default function IndustryLeaders() {
    return (
        <div className={styles.industryLeaders}>
            <motion.div
                className={styles.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <h2>
                    Learn From Industry Leaders
                </h2>
                <p>
                    Welcome to The Trading Carnival, where the brightest minds and
                    visionary leaders gather to explore the future of Forex, Web3, Crypto and More.
                </p>
            </motion.div>
            <motion.div
                className={styles.allCardAlignment}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
                <motion.div
                    className={styles.marqueeTrack}
                    animate={{ x: ["-50%", "0%"] }}
                    transition={{ ease: "linear", duration: 35, repeat: Infinity }}
                >
                    {
                        [...leaders, ...leaders].map((leader, index) => (
                            <div className={styles.card} key={index}>
                                <div className={styles.image}>
                                    <img src={leader.image} alt={leader.name} />
                                </div>
                                <div className={styles.layer}>
                                    <div className={styles.spacing}>
                                        <h3>
                                            {leader.name}
                                        </h3>
                                        <p>
                                            {leader.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </motion.div>
            </motion.div>
            <motion.div
                className={styles.allCardAlignment}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            >
                <motion.div
                    className={styles.marqueeTrack}
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ ease: "linear", duration: 35, repeat: Infinity }}
                >
                    {
                        [...leaderssec, ...leaderssec].map((leader, index) => (
                            <div className={styles.card} key={index}>
                                <div className={styles.image}>
                                    <img src={leader.image} alt={leader.name} />
                                </div>
                                <div className={styles.layer}>
                                    <div className={styles.spacing}>
                                        <h3>
                                            {leader.name}
                                        </h3>
                                        <p>
                                            {leader.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </motion.div>
            </motion.div>
        </div>
    )
}
