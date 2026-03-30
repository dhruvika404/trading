'use client'
import React from 'react'
import styles from './sponsors.module.scss';
import ArrowIcon from '@/icons/arrowIcon';
import CountUp from "react-countup";
import { motion } from 'framer-motion';

const SponsorsImage = '/assets/images/sponsors.png';

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const imageVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const counterVariant = {
    hidden: { opacity: 0, scale: 0.8, x: 20 },
    visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.6, type: "spring", stiffness: 100 } }
};

export default function Sponsors() {
    return (
        <div>
            <div className={styles.sponsors}>
                <motion.div
                    className={styles.sponsorsContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={staggerContainer}
                >
                    <div className={styles.headerAlignment}>
                        <div>
                            <motion.h2 variants={fadeInUp}>
                                The Trading Carnival Sponsors
                            </motion.h2>
                            <motion.p variants={fadeInUp}>
                                The Premier event for professionals across various industries who are
                                passionate about crypto, forex, web3 and more.
                            </motion.p>
                        </div>
                        <motion.div className={styles.button} variants={fadeInUp}>
                            <button aria-label='become sponsor'>
                                become sponsor
                                <ArrowIcon />
                            </button>
                        </motion.div>
                    </div>
                    <motion.div className={styles.image} variants={imageVariant}>
                        <img src={SponsorsImage} alt="SponsorsImage" />
                        <motion.div className={styles.counterBox} variants={counterVariant}>
                            <div>
                                <h3>
                                    <CountUp
                                        start={0}
                                        end={20}
                                        duration={4}
                                        enableScrollSpy={true}
                                        scrollSpyOnce={true}
                                    /> +
                                </h3>
                                <p>sponsors</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}
