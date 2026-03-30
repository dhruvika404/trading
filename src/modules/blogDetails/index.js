import React from 'react'
import styles from './blogDetails.module.scss';
import CommonBanner from '@/components/commonBanner';
import TableOfContent from './tableOfContent';
import RelevantBlogs from './relevantBlogs';
const BlogDetailsImage = '/assets/images/blogdetails.png';
export default function BlogDetails() {
    return (
        <div>
            <CommonBanner pagetitle="CATEGORY NAME" title='Lorem Ipsum is simply dummy text printing ' description='Last updated: February 06, 2026' />
            <div className={styles.mainImage}>
                <img src={BlogDetailsImage} alt='BlogDetailsImage' />
            </div>
            <TableOfContent />
            <RelevantBlogs />
        </div>
    )
}
