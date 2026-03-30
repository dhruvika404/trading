'use client';
import React from 'react'
import styles from './insights.module.scss';
import ArrowIcon from '@/icons/arrowIcon';
import BlogCard from '@/components/blogCard';
import { motion } from 'framer-motion';
import Link from 'next/link';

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

export default function Insights() {
    return (
        <div className={styles.insights}>
            <motion.div
                className={styles.insightsContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
            >
                <div className={styles.title}>
                    <motion.h2 variants={fadeInUp}>
                        Insights from The
                        Trading Carnival
                    </motion.h2>
                    <motion.p variants={fadeInUp}>
                        Latest updates, strategies, industry trends, and insights from trading, digital
                        business, and Web3.
                    </motion.p>
                </div>
                <motion.div className={styles.grid} variants={staggerContainer}>
                    {
                        [...Array(4)].map((_, index) => {
                            return (
                                <motion.div key={index} variants={fadeInUp}>
                                    <BlogCard />
                                </motion.div>
                            )
                        })
                    }
                </motion.div>
                <motion.div className={styles.button} variants={fadeInUp}>
                    <Link href="/blogs">
                        <motion.button
                            aria-label='View All Blogs'
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                            View All Blogs
                            <ArrowIcon />
                        </motion.button>
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    )
}
