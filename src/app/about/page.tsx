import { PageHeader } from '@/components/layout/PageHeader';
import { AboutSection } from '@/components/sections/AboutSection';
import { BrandSliderSection } from '@/components/sections/BrandSliderSection';
import { EveningCtaBanner } from '@/components/sections/EveningCtaBanner';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { MeetTheChefSection } from '@/components/sections/MeetTheChefSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { TestimonialsSection} from '@/components/sections/TestimonialsSection';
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
             <MeetTheChefSection />
             <TeamSection />
             <HowItWorksSection />
             <BrandSliderSection durationSeconds={65} />
             <TestimonialsSection />
             <EveningCtaBanner />
        </div>
    );
};

export default page;