'use client';

import React, { useRef, useState, useEffect } from 'react';
import styles from './filterSection.module.scss';
import FilterIcon from '@/icons/filterIcon';
import { motion } from 'framer-motion';

const filterTabs = [
    "All",
    "Trading",
    "Web3 & DeFi",
    "Forex",
    "E-Commerce",
    "Digital Marketing",
    "E-Learning"
];

export default function FilterSection() {
    const [activeTab, setActiveTab] = useState("All");
    const [width, setWidth] = useState(0);
    const carouselRef = useRef(null);

    useEffect(() => {
        if (carouselRef.current) {
            const scrollW = carouselRef.current.scrollWidth;
            const offsetW = carouselRef.current.offsetWidth;
            const maxScroll = scrollW - offsetW;
            setWidth(maxScroll > 0 ? maxScroll : 0);
        }
        
        // Update on resize
        const handleResize = () => {
            if (carouselRef.current) {
                const scrollW = carouselRef.current.scrollWidth;
                const offsetW = carouselRef.current.offsetWidth;
                const maxScroll = scrollW - offsetW;
                setWidth(maxScroll > 0 ? maxScroll : 0);
            }
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className={styles.filterSection}>
            <span>
                Filter By Track
            </span>
            <motion.div 
                ref={carouselRef} 
                className={styles.filterOptions}
            >
                <motion.div 
                    drag="x" 
                    dragConstraints={{ right: 0, left: -width }} 
                    className={styles.innerCarousel}
                >
                    {filterTabs.map((tab, idx) => {
                        const isActive = activeTab === tab;
                        return (
                            <button 
                                key={idx}
                                className={isActive ? styles.active : ''}
                                onClick={() => setActiveTab(tab)}
                            >
                                <div className={styles.icon}>
                                    <FilterIcon />
                                </div>
                                {tab}
                            </button>
                        );
                    })}
                </motion.div>
            </motion.div>
        </div>
    )
}
