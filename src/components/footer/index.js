import React from 'react'
import styles from './footer.module.scss';
import Link from 'next/link';
const Logo = '/assets/logo/logo.svg';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.footerAlignment}>
                    <div className={styles.left}>
                        <div className={styles.logo}>
                            <Link href="/">
                                <img src={Logo} alt='Logo' />
                            </Link>
                        </div>
                        <div className={styles.text}>
                            <p>
                                Step into The World’s Most Electrifying Digital Economy Festival,
                                where innovation meets inspiration. Join global thought leaders, entrepreneurs, and technology pioneers for three days packed with insightful talks, interactive experiences, and powerful connections. Discover the future of AI, sustainability, and digital transformation shaping tomorrow’s economy.
                            </p>
                        </div>
                    </div>
                    <div className={styles.right}>
                        <div className={styles.items}>
                            <h3>
                                QUICK LINKS
                            </h3>
                            <Link href='/' aria-label='Home'>Home</Link>
                            <Link href='/' aria-label='About'>About</Link>
                            <Link href='/' aria-label='Speakers'>Speakers</Link>
                            <Link href='/agenda' aria-label='Schedule'>Schedule</Link>
                            <Link href='/become-a-sponsor' aria-label='Sponsors'>Sponsors</Link>
                            <Link href="/blogs" aria-label="Blog">Blog</Link>
                            <a href="mailto:hello@tradingcarnival.com" aria-label="Contact">Contact</a>
                        </div>
                        <div className={styles.items}>
                            <h3>
                                CONTACT
                            </h3>
                            <a href="mailto:hello@tradingcarnival.com">
                                hello@tradingcarnival.com
                            </a>
                            <div className={styles.spacing}></div>
                            <h3>
                                LEGAL
                            </h3>
                            <Link href="/terms-and-conditions" aria-label="Terms and Conditions">Terms and Conditions</Link>
                            <Link href="/privacy-policy" aria-label="Privacy Policy">Privacy Policy</Link>
                        </div>
                        <div className={styles.items}>
                            <h3>
                                SOCIAL
                            </h3>
                            <a
                                href="https://x.com/TradingCarnival"
                                aria-label="X"
                                target="_blank"
                                rel="noreferrer"
                            >
                                X
                            </a>
                            <a
                                href="https://www.linkedin.com/company/112501887/"
                                aria-label="LinkedIn"
                                target="_blank"
                                rel="noreferrer"
                            >
                                LinkedIn
                            </a>
                            <a
                                href="https://www.facebook.com/thetradingcarnival/"
                                aria-label="Facebook"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Facebook
                            </a>
                            {/* <a aria-label='Telegram'>Telegram</a> */}
                            <a
                                href="https://www.instagram.com/thetradingcarnival/"
                                aria-label="Instagram"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>
                </div>
                <div className={styles.copyRight}>
                    <p>
                        © Copyright 2026 The Trading Carnival, All Rights Reserved
                    </p>
                </div>
            </div>
        </footer>
    )
}
