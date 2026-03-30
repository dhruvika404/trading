'use client'
import React from 'react'
import { motion } from 'framer-motion';
import styles from './herobanner.module.scss';
import Header from '@/components/header';
import ArrowIcon from '@/icons/arrowIcon';
import PrimaryArrow from '@/icons/primaryArrow';
import Link from 'next/link';
import { openBookTicketInNewTab } from '@/constants/bookTicket';
const Image1 = '/assets/images/img1.png';
const Image2 = '/assets/images/img2.png';
const Image3 = '/assets/images/img3.png';
const Image4 = '/assets/images/img4.png';
const Image5 = '/assets/images/img5.png';
const Image6 = '/assets/images/img6.png';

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Herobanner() {
    return (
        <div>
            <div className={styles.herobanner}>
                <div className={styles.whitebackground}>
                    <Header />
                    <motion.div
                        className={styles.grid}
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        <div className={styles.griditems}>
                            <motion.div className={styles.text} variants={staggerContainer}>
                                <motion.h1 variants={fadeInUp}>
                                    The World's Most  Electrifying
                                    Digital Economy Festival
                                </motion.h1>

                                <motion.p variants={fadeInUp}>
                                    The Trading Carnival is the region’s most dynamic multi-industry event, bringing together traders, entrepreneurs, marketers, Web3 builders, e-commerce leaders, and digital innovators
                                    under one roof.
                                </motion.p>
                                <motion.div className={styles.buttonAlignment} variants={fadeInUp}>
                                    <motion.button
                                        aria-label='Buy Tickets'
                                        onClick={() => openBookTicketInNewTab()}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    >
                                        Buy Tickets
                                        <ArrowIcon />
                                    </motion.button>
                                    <Link href="/agenda">
                                        <motion.button
                                            className={styles.outline}
                                            aria-label='View Agenda'
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                        >
                                            View Agenda
                                            <PrimaryArrow />
                                        </motion.button>
                                    </Link>
                                </motion.div >
                            </motion.div >
                        </div >
                        <motion.div className={styles.griditems} variants={fadeInUp}>
                            <div className={styles.twoCol}>
                                <div className={styles.items}>
                                    <motion.div
                                        className={styles.marqueeTrack}
                                        animate={{ y: ['0%', '-50%'] }}
                                        transition={{
                                            duration: 8,
                                            ease: 'linear',
                                            repeat: Infinity,
                                        }}
                                    >
                                        {[Image1, Image2, Image3, Image1, Image2, Image3].map((src, i) => (
                                            <div key={i} className={styles.imagestyle}>
                                                <img src={src} alt={`img-${i}`} />
                                            </div>
                                        ))}
                                    </motion.div>
                                </div>
                                <div className={styles.items}>
                                    <motion.div
                                        className={styles.marqueeTrack}
                                        animate={{ y: ['-50%', '0%'] }}
                                        transition={{
                                            duration: 8,
                                            ease: 'linear',
                                            repeat: Infinity,
                                        }}
                                    >
                                        {[Image4, Image5, Image6, Image4, Image5, Image6].map((src, i) => (
                                            <div key={i} className={styles.imagestyle}>
                                                <img src={src} alt={`img-${i}`} />
                                            </div>
                                        ))}
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div >

                </div >
            </div >
        </div >
    )
}
