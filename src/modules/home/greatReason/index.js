'use client'
import React from 'react'
import { motion } from 'framer-motion';
import styles from './greatReason.module.scss';
import LeftIcon from '@/icons/leftIcon';
import ArrowIcon from '@/icons/arrowIcon';
import PrimaryArrow from '@/icons/primaryArrow';
import Link from 'next/link';
import { openBookTicketInNewTab } from '@/constants/bookTicket';

const cards = [
    {
        icon: '/assets/icons/Visionaries.svg',
        title: 'Learn From Global Visionaries',
        description: 'Hear powerful insights from industry leaders, innovators, and digital pioneers shaping the future of AI, fintech, and the digital economy.',
    },
    {
        icon: '/assets/icons/Technologies.svg',
        title: 'Experience Future Technologies',
        description: 'Discover the latest breakthroughs in AI, blockchain, digital transformation, and sustainable innovation through interactive sessions and live demonstrations.',
    },
    {
        icon: '/assets/icons/Connect-icon.svg',
        title: 'Connect With the Right People',
        description: 'Build valuable relationships with entrepreneurs, investors, founders, and tech leaders from around the world through high-impact networking opportunities.',
    }
];
export default function GreatReason() {
    return (
        <div className={styles.greatReason}>
            <div className={styles.greatReasonContainer}>
                <motion.div
                    className={styles.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2>
                        Great reason to attend
                        The Trading carnival
                    </h2>
                    <p>
                        The premier event for professionals across various industries who are passionate
                        about innovation, technology, and leadership. Over the course.
                    </p>
                </motion.div>
                <div className={styles.grid}>
                    {
                        cards.map((data, index) => {
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.1 + index * 0.2, ease: "easeOut" }}
                                >
                                    <div className={`${styles.items} ${index === 0 ? styles.itemLeft : index === 1 ? styles.itemCenter : styles.itemRight}`}>
                                        <div className={styles.iconCenter}>
                                            <img src={data.icon} alt={data.title} />
                                        </div>
                                        <h3>
                                            {data.title}
                                        </h3>
                                        <p>
                                            {data.description}
                                        </p>
                                        <Link href="/agenda" className={styles.buttonAlignment} style={{ textDecoration: 'none', display: 'flex' }}>
                                            <span>
                                                EXPLORE AGENDA
                                            </span>
                                            <LeftIcon />
                                        </Link>

                                    </div>
                                </motion.div>
                            )
                        })
                    }
                </div>
                <motion.div
                    className={styles.buttonAlignment}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                >
                    <motion.button
                        aria-label='Buy Tickets'
                        onClick={() => openBookTicketInNewTab()}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        Buy Tickets
                        <ArrowIcon />
                    </motion.button>
                    <Link href="/agenda" passHref legacyBehavior>
                        <motion.button
                            className={styles.outline}
                            aria-label='View Agenda'
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            View Agenda
                            <PrimaryArrow />
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </div>
    )
}
