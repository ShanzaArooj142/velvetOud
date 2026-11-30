import React from 'react'
import AboutHero from '../components/about/AboutHero'
import OurStory from '../components/about/OurStory'
import MissionVision from '../components/about/MissionVision'
import WhyChoose from '../components/about/WhyChoose'
import OurCommitment from '../components/about/OurCommitment'
import ExploreCollectionCta from '../components/about/ExploreCollectionCta'


const About = () => {
  return (
    <div>
     <AboutHero/>
     <OurStory/>
     <MissionVision/>
     <WhyChoose/>
     <OurCommitment/>
     <ExploreCollectionCta/>
    </div>
  )
}

export default About
