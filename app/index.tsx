import React, { useRef } from 'react';
import { ScrollView } from 'react-native';
import "@/global.css";
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeatureShowcase from '@/components/FeatureShowcase';
import CharacterGallery from '@/components/CharacterGallery';

export default function HomeScreen() {
  const scrollViewRef = useRef<ScrollView>(null);

  const scrollToCharacters = () => {
    scrollViewRef.current?.scrollTo({ y: 1000, animated: true });
  };

  return (
    <>
      <Navbar />
      <ScrollView
        ref={scrollViewRef}
        className="flex-1 bg-background"
        showsVerticalScrollIndicator={false}
      >
        <HeroSection
          onStartCoding={() => console.log('Start Coding')}
          onMeetCharacters={scrollToCharacters}
        />
        <FeatureShowcase />
        <CharacterGallery />
      </ScrollView>
    </>
  );
}