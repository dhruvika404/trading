'use client';
import React, { useState } from 'react';
import styles from './header.module.scss';
import ArrowIcon from '@/icons/arrowIcon';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { openBookTicketInNewTab } from '@/constants/bookTicket';

const Logo = '/assets/logo/logo.svg';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const variants = {
        hidden: { x: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
        visible: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30, staggerChildren: 0.1, delayChildren: 0.2 } },
        exit: { x: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <Link href="/">
                        <img src={Logo} alt='Logo' />
                    </Link>
                </div>
                <div className={styles.menu}>
                    <Link href="/agenda" aria-label='Agenda'>Agenda</Link>
                    <Link href="/become-a-sponsor" aria-label='Become a sponsor'>Become a sponsor</Link>
                    <Link href="/blogs" aria-label='blog'>blog</Link>
                </div>
                <div className={styles.button}>
                    <button aria-label='Buy Tickets' onClick={() => openBookTicketInNewTab()}>
                        Buy Tickets
                        <ArrowIcon />
                    </button>
                </div>
                <div className={styles.mobileMenu} onClick={toggleMenu}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                        <path d="M64 160C64 142.3 78.3 128 96 128L480 128C497.7 128 512 142.3 512 160C512 177.7 497.7 192 480 192L96 192C78.3 192 64 177.7 64 160zM128 320C128 302.3 142.3 288 160 288L544 288C561.7 288 576 302.3 576 320C576 337.7 561.7 352 544 352L160 352C142.3 352 128 337.7 128 320zM512 480C512 497.7 497.7 512 480 512L96 512C78.3 512 64 497.7 64 480C64 462.3 78.3 448 96 448L480 448C497.7 448 512 462.3 512 480z" />
                    </svg>
                </div>
            </header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.mobileheader}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={variants}
                    >
                        <div className={styles.mobileTop}>
                            <div className={styles.logo}>
                                <Link href="/" onClick={toggleMenu}>
                                    <img src={Logo} alt='Logo' />
                                </Link>
                            </div>
                            <div className={styles.closeIcon} onClick={toggleMenu}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="24" height="24">
                                    <path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7L86.6 105.3c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256L41.3 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3l105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256l105.3-105.4z" />
                                </svg>
                            </div>
                        </div>

                        <div className={styles.mobileBody}>
                            <motion.div className={styles.menu} variants={itemVariants}>
                                <Link href="/agenda" aria-label='Agenda' onClick={toggleMenu}>Agenda</Link>
                                <Link href="/become-a-sponsor" aria-label='Become a sponsor' onClick={toggleMenu}>Become a sponsor</Link>
                                <Link href="/blogs" aria-label='blog' onClick={toggleMenu}>blog</Link>
                            </motion.div>
                        </div>
                        <div className={styles.mobileFooter}>
                            <motion.div className={styles.button} variants={itemVariants}>
                                <button aria-label='Buy Tickets' onClick={() => openBookTicketInNewTab()}>
                                    Buy Tickets
                                    <ArrowIcon />
                                </button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

