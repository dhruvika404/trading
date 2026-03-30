import React from 'react'
import styles from './pagination.module.scss';
import LeftArrow from '@/icons/leftArrow';
export default function Pagination() {
    return (
        <div className={styles.paginationCenter}>
            <div className={styles.leftArrow}>
                <LeftArrow />
            </div>
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>.</span>
            <span>.</span>
            <span>.</span>
            <span>20</span>
            <div className={styles.rightArrow}>
                <LeftArrow />
            </div>
            <div className={styles.line}></div>
            <span>
                Go to page:
            </span>
            <input type="text" />
        </div>
    )
}
