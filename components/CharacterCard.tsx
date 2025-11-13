import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Character } from '@/data/characters';

interface CharacterCardProps {
  character: Character;
  onPress?: () => void;
  index?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function CharacterCard({ character, onPress, index = 0 }: CharacterCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <AnimatedPressable
      entering={FadeInUp.delay(index * 100).duration(600)}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={animatedStyle}
      className="w-full mb-4"
    >
      <View className="bg-surface/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 shadow-2xl">
        {/* Character Avatar */}
        <View className="items-center mb-4">
          <LinearGradient
            colors={['#6366F1', '#EC4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="w-24 h-24 rounded-full p-1 mb-3"
          >
            <Image
              source={{ uri: character.avatar }}
              className="w-full h-full rounded-full bg-slate-800"
            />
          </LinearGradient>
          
          {/* Badge */}
          <View className="bg-primary/20 px-4 py-1 rounded-full border border-primary/30">
            <Text className="text-primary text-xs font-semibold">{character.badge}</Text>
          </View>
        </View>

        {/* Character Name */}
        <Text className="text-white text-xl font-bold text-center mb-1">
          {character.name}
        </Text>
        <Text className="text-gray-400 text-sm text-center mb-2 font-noto">
          {character.nameJp}
        </Text>

        {/* Series */}
        <Text className="text-gray-500 text-xs text-center mb-4">
          {character.series}
        </Text>

        {/* Traits */}
        <View className="flex-row flex-wrap justify-center gap-2 mb-4">
          {character.traits.slice(0, 3).map((trait, idx) => (
            <View key={idx} className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/50">
              <Text className="text-gray-300 text-xs">{trait}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <Text className="text-gray-400 text-sm text-center mb-4">
          {character.description}
        </Text>

        {/* Start Chat Button */}
        <Pressable className="active:opacity-80">
          <LinearGradient
            colors={['#6366F1', '#EC4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="py-3 rounded-full"
          >
            <Text className="text-white font-bold text-center">Start Chat</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </AnimatedPressable>
  );
}