import React from 'react';
import { Hero } from './sections/Hero';
import { Introduction } from './sections/Introduction';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { ExpertisePreview } from './sections/ExpertisePreview';
import { JourneyPreview } from './sections/JourneyPreview';
import { CallToAction } from './sections/CallToAction';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProjects />
      <ExpertisePreview />
      <JourneyPreview />
      <CallToAction />
    </>
  );
};

export default Home;
