import CommonBanner from '@/components/commonBanner'
import React from 'react'
import ExploreAgenda from './exploreAgenda'

export default function Agenda() {
    return (
        <div>
            <CommonBanner pagetitle="AGENDA" title='Plan Your 3 Days' description='Browse sessions across all days and tracks. Filter by what matters to you — then show up ready.' />
            <ExploreAgenda />
        </div>
    )
}
