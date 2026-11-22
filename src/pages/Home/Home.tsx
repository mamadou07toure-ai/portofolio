import React from 'react';
import { Hero } from './sections/Hero';
import { Introduction } from './sections/Introduction';
import { FeaturedProjects } from './sections/FeaturedProjects';
import { ExpertisePreview } from './sections/ExpertisePreview';
import { JourneyPreview } from './sections/JourneyPreview';
import { Stats } from './sections/Stats';
import { Philosophy } from './sections/Philosophy';
import { CallToAction } from './sections/CallToAction';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProjects />
      <ExpertisePreview />
      <JourneyPreview />
      <Stats />
      <Philosophy />
      <CallToAction />
    </>
  );
};

export default Home;
