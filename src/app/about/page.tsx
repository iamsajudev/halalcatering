import { PageHeader } from '@/components/layout/PageHeader';
import { AboutSection } from '@/components/sections/AboutSection';
import React from 'react';

const page = () => {
    return (
        <div>
            <PageHeader
                title="About"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "About" },
                ]}
                imageSrc="/images/pageheader.jpg"
                imageAlt="Candlelit private dining table"
            />
             <AboutSection />
        </div>
    );
};

export default page;