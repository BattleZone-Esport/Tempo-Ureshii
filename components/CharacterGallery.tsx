import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { characters } from '@/data/characters';
import CharacterCard from './CharacterCard';

const series = [
  'All',
  'Naruto',
  'Demon Slayer',
  'Dr. Stone',
  'Classroom of the Elite',
  'Rent-a-Girlfriend',
  'One Piece',
  'Jujutsu Kaisen',
  'Attack on Titan',
  'Fullmetal Alchemist'
];

export default function CharacterGallery() {
  const [selectedSeries, setSelectedSeries] = useState('All');

  const filteredCharacters = selectedSeries === 'All'
    ? characters
    : characters.filter(char => char.series === selectedSeries);

  return (
    <View className="bg-background px-6 py-12">
      <Animated.View entering={FadeInDown.delay(300).duration(800)}>
        {/* Header */}
        <Text className="text-4xl font-bold text-white text-center mb-2">
          Character Gallery
        </Text>
        <Text className="text-xl text-gray-400 text-center mb-2 font-noto">
          キャラクターギャラリー
        </Text>
        <Text className="text-sm text-gray-500 text-center mb-8">
          {filteredCharacters.length} Characters Available
        </Text>

        {/* Series Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-8"
          contentContainerClassName="gap-3"
        >
          {series.map((s) => (
            <Pressable
              key={s}
              onPress={() => setSelectedSeries(s)}
              className={`px-6 py-3 rounded-full ${
                selectedSeries === s
                  ? 'bg-primary'
                  : 'bg-surface/50 border border-slate-700'
              }`}
            >
              <Text
                className={`font-semibold ${
                  selectedSeries === s ? 'text-white' : 'text-gray-400'
                }`}
              >
                {s}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Character Grid */}
        <View className="gap-4">
          {filteredCharacters.map((character, index) => (
            <CharacterCard
              key={character.id}
              character={character}
              index={index}
            />
          ))}
        </View>

        {/* Empty State */}
        {filteredCharacters.length === 0 && (
          <View className="py-20 items-center">
            <Text className="text-gray-500 text-lg">No characters found</Text>
          </View>
        )}
      </Animated.View>
    </View>
  );
}