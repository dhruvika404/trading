import React from 'react'
import styles from './agendaTab.module.scss';
export default function AgendaTab() {
    return (
        <div className={styles.agendaTab}>
            <div className={styles.lightbg}>
                <button className={styles.active}>Day 1</button>
                <button>Day 2</button>
                <button>Day 3</button>
            </div>
        </div>
    )
}
