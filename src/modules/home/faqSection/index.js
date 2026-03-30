'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './faqSection.module.scss';
import PlusIcon from '@/icons/plusIcon';
import MinusIcon from '@/icons/minusIcon';
import PrimaryArrow from '@/icons/primaryArrow';
import classNames from 'classnames';
import { openBookTicketInNewTab } from '@/constants/bookTicket';

const faqData = [
    {
        id: 1,
        question: "1. Who should attend this event?",
        answer: "This event is designed for entrepreneurs, traders, investors, digital marketers, developers, educators, and professionals who want to stay ahead in the rapidly evolving digital economy. Whether you are a beginner or an experienced professional, the sessions will provide valuable insights and opportunities."
    },
    {
        id: 2,
        question: "2. What can I expect from the event?",
        answer: "You can expect insightful sessions, real-world case studies, and hands-on workshops that give you actionable strategies to apply immediately in your field."
    },
    {
        id: 3,
        question: "3. Will there be networking opportunities?",
        answer: "Yes, we have dedicated networking sessions where you can connect with industry leaders, like-minded professionals, and potential collaborators."
    },
    {
        id: 4,
        question: "4. Do I need prior experience to attend?",
        answer: "No prior experience is necessary. The event offers tracks suitable for both beginners and seasoned professionals."
    },
    {
        id: 5,
        question: "5. Will the sessions be recorded or available later?",
        answer: "All main stage sessions and most workshops will be recorded and provided to attendees within a week after the event concludes."
    },
    {
        id: 6,
        question: "6. How can I register for the event?",
        answer: "You can register directly on our website by clicking the 'Book a Ticket' button, choosing your pass, and completing the checkout process."
    }
];

export default function FaqSection() {
    const [activeId, setActiveId] = useState(1);
    const activeFaq = faqData.find(faq => faq.id === activeId);

    return (
        <div>
            <div className={styles.faqsectionAlignment}>
                <div className={styles.container}>
                    <div className={styles.title}>
                        <h2>
                            Your Questions Answered.
                        </h2>
                        <p>
                            Hear from past attendees about their experiences at the conference. event for professionals
                            looking to make a significant impact in their field.
                        </p>
                    </div>
                    <div className={styles.grid}>
                        <div className={styles.items}>
                            {faqData.map((faq) => {
                                const isActive = faq.id === activeId;
                                return (
                                    <div
                                        key={faq.id}
                                        className={classNames(styles.faqHeader, { [styles.active]: isActive })}
                                        onClick={() => setActiveId(faq.id)}
                                    >
                                        <h3>{faq.question}</h3>
                                        <div className={styles.toggle}>
                                            <AnimatePresence mode="wait" initial={false}>
                                                <motion.div
                                                    key={isActive ? "minus" : "plus"}
                                                    initial={{ rotate: isActive ? -90 : 90, opacity: 0 }}
                                                    animate={{ rotate: 0, opacity: 1 }}
                                                    exit={{ rotate: isActive ? 90 : -90, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    {isActive ? <MinusIcon /> : <PlusIcon />}
                                                </motion.div>
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className={styles.itemWrapper}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeId}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                    className={styles.body}
                                >
                                    <div className={styles.bodyHeader}>
                                        <h3>Answer:</h3>
                                    </div>
                                    <div className={styles.text}>
                                        <p>{activeFaq?.answer}</p>
                                    </div>
                                    <div className={styles.button}>
                                        <button aria-label='book a ticket' onClick={() => openBookTicketInNewTab()}>
                                            book a ticket
                                            <PrimaryArrow />
                                        </button>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

