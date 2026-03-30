'use client'
import React from 'react'
import { motion } from 'framer-motion';
import styles from './tradingCarnival.module.scss';
import ArrowIcon from '@/icons/arrowIcon';
import PrimaryArrow from '@/icons/primaryArrow';
import Link from 'next/link';
import { openBookTicketInNewTab } from '@/constants/bookTicket';
const TradingCarnivalBanner = '/assets/images/tradingCarnival.png';
const TradingProfile = '/assets/images/trading-profile.png';
const Insights = '/assets/icons/Insights.svg';
const Knowledge = '/assets/icons/Knowledge.svg';
const Connect = '/assets/icons/Connect.svg';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
};

const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
};

const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
};

const fadeIn = {
    hidden: { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1 },
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const viewportOpts = { once: true, amount: 0.2 };

export default function TradingCarnival() {
    return (
        <div className={styles.tradingCarnival}>
            <div className={styles.sectionContainer}>
                <motion.div
                    className={styles.whitebox}
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOpts}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    {/* Banner image slides in from left */}
                    <motion.div
                        className={styles.image}
                        variants={fadeLeft}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportOpts}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <img src={TradingCarnivalBanner} alt="TradingCarnivalBanner" />
                    </motion.div>

                    <div className={styles.grid}>
                        {/* Left column */}
                        <div className={styles.items}>
                            {/* Heading + paragraph fade up */}
                            <motion.div
                                className={styles.textstyle}
                                variants={staggerContainer}
                                initial="hidden"
                                whileInView="visible"
                                viewport={viewportOpts}
                            >
                                <motion.h2
                                    variants={fadeUp}
                                    transition={{ duration: 0.65, ease: 'easeOut' }}
                                >
                                    What is the trading carnival?
                                </motion.h2>
                                <motion.p
                                    variants={fadeUp}
                                    transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
                                >
                                    Step into The World's Most Electrifying Digital Economy Festival, where innovation meets inspiration. Join global thought leaders, entrepreneurs, and technology pioneers for three days packed with insightful talks, interactive experiences, and powerful
                                    connections. Discover the future of AI, sustainability, and digital transformation shaping tomorrow's economy.
                                </motion.p>
                            </motion.div>

                            {/* Buttons fade up staggered */}
                            <motion.div
                                className={styles.buttonAlignment}
                                variants={staggerContainer}
                                initial="hidden"
                                whileInView="visible"
                                viewport={viewportOpts}
                            >
                                <motion.button
                                    aria-label='Buy Tickets'
                                    onClick={() => openBookTicketInNewTab()}
                                    variants={fadeUp}
                                    transition={{ duration: 0.5, ease: 'easeOut' }}
                                    whileHover={{ scale: 1.05, y: -3, boxShadow: '0 8px 24px rgba(6,67,253,0.35)' }}
                                    whileTap={{ scale: 0.97, y: 0 }}
                                >
                                    Buy Tickets
                                    <ArrowIcon />
                                </motion.button>
                                <Link href="/become-a-sponsor">
                                    <motion.button
                                        className={styles.outline}
                                        aria-label='View Agenda'
                                        variants={fadeUp}
                                        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
                                        whileHover={{ scale: 1.05, y: -3, boxShadow: '0 8px 24px rgba(1,4,90,0.15)' }}
                                        whileTap={{ scale: 0.97, y: 0 }}
                                    >
                                        become a sponsor
                                        <PrimaryArrow />
                                    </motion.button>
                                </Link>f
                            </motion.div>

                            {/* Three stat cards — staggered fade up */}
                            <motion.div
                                className={styles.threeCol}
                                variants={staggerContainer}
                                initial="hidden"
                                whileInView="visible"
                                viewport={viewportOpts}
                            >
                                {[
                                    { icon: Insights, alt: 'Insights', h3: 'Insights from', p: 'previous years' },
                                    { icon: Knowledge, alt: 'Knowledge', h3: 'Sessions on', p: 'Knowledge Sharing' },
                                    { icon: Connect, alt: 'Connect', h3: 'Connect with', p: 'Industry Leaders' },
                                ].map(({ icon, alt, h3, p }) => (
                                    <motion.div
                                        key={alt}
                                        className={styles.content}
                                        variants={fadeUp}
                                        transition={{ duration: 0.55, ease: 'easeOut' }}
                                    >
                                        <img src={icon} alt={alt} />
                                        <div className={styles.text}>
                                            <h3>{h3}</h3>
                                            <p>{p}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right column — profile image slides from right */}
                        <motion.div
                            className={styles.items}
                            variants={fadeRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={viewportOpts}
                            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.2 }}
                        >
                            <div className={styles.image}>
                                <img src={TradingProfile} alt='TradingProfile' />
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
