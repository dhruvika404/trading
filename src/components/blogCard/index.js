import React from 'react'
import styles from './blogCard.module.scss';
import classNames from 'classnames';
import Link from 'next/link';
const CardImage = '/assets/images/card-img.png';

export default function BlogCard({ lightText }) {
    return (
        <Link href="/blog-details" className={classNames(styles.blogcard, lightText ? styles.lightText : "")} style={{ textDecoration: 'none', display: 'block' }}>

            <div className={styles.image}>
                <img src={CardImage} alt='CardImage' />
                <div className={styles.tag}>
                    <button aria-label='CRYPTO'>
                        CRYPTO
                    </button>
                </div>
            </div>
            <div className={styles.details}>
                <h3>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </h3>
                <p>
                    16-12-26
                </p>
            </div>
        </Link>
    )
}