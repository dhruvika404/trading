import React from 'react'
import styles from './relevantBlogs.module.scss';
import BlogCard from '@/components/blogCard';
export default function RelevantBlogs() {
    return (
        <div className={styles.relevantBlogs}>
            <div className='container-xl'>
                <div className={styles.title}>
                    <h2>
                        Relevant blogs
                    </h2>
                </div>
                <div className={styles.grid}>
                    {
                        [...Array(4)].map((_, index) => {
                            return <BlogCard key={index} />
                        })
                    }
                </div>
            </div>
        </div>
    )
}
