'use client';
import React from 'react'
import styles from './commonBanner.module.scss';
import Header from '../header';
import { motion } from 'framer-motion';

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function CommonBanner({ pagetitle, title, description }) {
    return (
        <div className={styles.commonBanner}>
            <div className={styles.whitebackground}>
                <Header />
                <div className={styles.heightSection}>
                    <motion.div 
                        className={styles.container}
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        <motion.span variants={fadeInUp}>
                            {pagetitle}
                        </motion.span>
                        <motion.h1 variants={fadeInUp}>
                            {title}
                        </motion.h1>
                        <motion.p variants={fadeInUp}>
                            {description}
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
