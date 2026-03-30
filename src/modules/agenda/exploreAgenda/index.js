'use client';
import React from 'react';
import styles from './exploreAgenda.module.scss';
import AgendaTab from './agendaTab';
import FilterSection from '../filterSection';
import { motion } from 'framer-motion';

const ProfileImage = '/assets/images/profile-group.svg';

const agendaData = [
    {
        id: 1,
        tagline: "KEYNOTE",
        title: "Opening Keynote: The Future of the Digital Economy",
        description: "How trading, Web3, and online business are colliding and what every ambitious person in the room needs to do next. The session that sets the tone for 3 days",
        setTime: "09:00AM - 10:30AM",
        duration: "90 MIN"
    },
    {
        id: 2,
        tagline: "TRADING",
        title: "The Trader's Edge: Reading Markets Before They Move",
        description: "Technical patterns, sentiment indicators, and the mindset that separates consistent winners from the crowd.",
        setTime: "10:30AM - 11:30AM",
        duration: "60 MIN"
    },
    {
        id: 3,
        tagline: "WEB3 & DEFI",
        title: "DeFi Without the Hype: What's Actually Generating Returns",
        description: "Strip out the noise. Real on-chain strategies, real yield, and what the smart money is doing in 2026.",
        setTime: "11:30AM - 12:30PM",
        duration: "60 MIN"
    }
];

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] } 
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1
        }
    }
};

export default function ExploreAgenda() {
    return (
        <section className={styles.exploreAgenda}>
            <div className='container-md'>
                <motion.div 
                    className={styles.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={staggerContainer}
                >
                    <motion.h2 variants={fadeInUp}>
                        Explore the agenda
                        from this conference.
                    </motion.h2>
                    <motion.p variants={fadeInUp}>
                        Schedule and plan your day. Discover key sessions, speakers, & activities to
                        enhance experience. Don't miss out the premier IT event of the year!
                    </motion.p>
                </motion.div>
                
                <AgendaTab />
                <FilterSection />
                
                <motion.div 
                    className={styles.allCardAlignment}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={staggerContainer}
                >
                    {agendaData.map((item) => (
                        <motion.div 
                            key={item.id} 
                            className={styles.card}
                            variants={fadeInUp}
                            whileHover={{ 
                                y: -8, 
                                boxShadow: "0px 20px 40px rgba(1, 4, 90, 0.12)",
                                transition: { duration: 0.3, ease: "easeOut" }
                            }}
                        >
                            <div className={styles.tagline}>
                                <button>{item.tagline}</button>
                            </div>
                            <div className={styles.content}>
                                <h3>
                                    {item.title}
                                </h3>
                                <p>
                                    {item.description}
                                </p>
                            </div>
                            <div className={styles.bottomAlignment}>
                                <div>
                                    <span>
                                        set Time:
                                    </span>
                                    <p>{item.setTime}</p>
                                </div>
                                <div>
                                    <span>
                                        Duration:
                                    </span>
                                    <p>{item.duration}</p>
                                </div>
                                <div className={styles.profileAlignment}>
                                    <span>Speakers:</span>
                                    <img src={ProfileImage} alt='ProfileImage' />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
