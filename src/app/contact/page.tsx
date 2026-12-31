import type { Metadata } from 'next';
import ContactPage from '@/components/contact/ContactPage';
import { LocationMap } from '@/components/contact/LocationMap';
import { EveningCtaBanner } from '@/components/sections/EveningCtaBanner';
import { buildPageMetadata, fetchPage } from '@/lib/api';
import React from 'react';

export async function generateMetadata(): Promise<Metadata> {
    const pageData = await fetchPage('contact');
    const seo = pageData && pageData !== 'not_found' ? pageData.seo : undefined;
    return buildPageMetadata(seo, {
        title: 'Contact',
        description:
            'Reach out to plan your Halal-certified wedding, corporate luncheon, or private dinner in Charleston & the Lowcountry.',
    });
}

const page = () => {
    return (
        <div>
            <ContactPage />
            <LocationMap />
            <EveningCtaBanner />
        </div>
    );
};

export default page;