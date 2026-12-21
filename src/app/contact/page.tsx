import ContactPage from '@/components/contact/ContactPage';
import { LocationMap } from '@/components/contact/LocationMap';
import { EveningCtaBanner } from '@/components/sections/EveningCtaBanner';
import React from 'react';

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