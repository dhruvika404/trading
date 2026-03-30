import React from 'react'
import styles from './allBlogsList.module.scss';
import FilterSection from '@/modules/agenda/filterSection';
import BlogCard from '@/components/blogCard';
import Pagination from '@/components/pagination';
export default function AllBlogsList() {
    return (
        <div className={styles.allblogList}>
            <div className='container-xl'>
                <FilterSection />
                <div className={styles.grid}>
                    {
                        [...Array(8)].map((_, index) => {
                            return (
                                <BlogCard lightText key={index} />
                            )
                        })
                    }
                </div>
                <Pagination />
            </div>


        </div>
    )
}
