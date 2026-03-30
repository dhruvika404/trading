import CommonBanner from '@/components/commonBanner'
import React from 'react'
import MarketingForm from './marketingForm'

export default function BecomeaSponsor() {
    return (
        <div>
            <CommonBanner pagetitle="GET INTO SPOTLIGHT" title='BECOME A SPONSOR' description='Insights, announcements and updates from The Traders Carnival' />
            <MarketingForm />
        </div>
    )
}
