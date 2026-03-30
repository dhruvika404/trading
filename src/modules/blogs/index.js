import CommonBanner from '@/components/commonBanner'
import React from 'react'
import AllBlogsList from './allBlogsList'

export default function Blogs() {
    return (
        <div>
            <CommonBanner pagetitle="INSIGHTS" title='Blogs' description='Insights, announcements and updates from The Traders Carnival' />
            <AllBlogsList />
        </div>
    )
}
