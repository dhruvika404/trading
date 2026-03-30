'use client';
import React from 'react'
import styles from './bookTicket.module.scss';
import ArrowIcon from '@/icons/arrowIcon';
import PrimaryArrow from '@/icons/primaryArrow';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { openBookTicketInNewTab } from '@/constants/bookTicket';

const TicketImage = '/assets/images/ticket1.png';
const BirdIcon = '/assets/icons/bird.svg';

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

const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
};



export default function BookTicket() {
    return (
        <div className={styles.bookTicket}>
            <div className={styles.whitebg}>
                <div className='container-lg'>
                    <motion.div
                        className={styles.grid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={staggerContainer}
                    >
                        <div className={styles.items}>
                            <motion.div className={styles.image} variants={scaleIn}>
                                <img src={TicketImage} alt='TicketImage' />
                            </motion.div>
                        </div>
                        <div className={styles.items}>
                            <motion.div className={styles.details} variants={staggerContainer}>
                                <motion.img src={BirdIcon} alt='BirdIcon' variants={fadeInUp} />
                                <motion.h2 variants={fadeInUp}>
                                    Early Bird Registration
                                    Ends Soon – Act Now.
                                </motion.h2>
                                <motion.p variants={fadeInUp}>
                                    The premier event for professionals across various industries who are
                                    passionate about web3, crypto, forex and technology..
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
                                    <Link href="/become-a-sponsor">
                                        <motion.button
                                            className={styles.outline}
                                            aria-label='become a sponsor'
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                        >
                                            become a sponsor
                                            <PrimaryArrow />
                                        </motion.button>
                                    </Link>
                                </motion.div>
                            </motion.div >
                        </div >
                    </motion.div >
                </div >
            </div >
        </div >
    )
}
