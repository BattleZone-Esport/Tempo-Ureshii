import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface HeroSectionProps {
  onStartCoding?: () => void;
  onMeetCharacters?: () => void;
}

export default function HeroSection({ onStartCoding, onMeetCharacters }: HeroSectionProps) {
  return (
    <View className="min-h-screen bg-background px-6 pt-20 pb-12 items-center justify-center">
      <Animated.View entering={FadeInDown.delay(200).duration(800)} className="items-center">
        {/* Logo */}
        <View className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary items-center justify-center mb-8 shadow-2xl">
          <Text className="text-6xl">🎭</Text>
        </View>

        {/* Title */}
        <Text className="text-5xl font-bold text-white text-center mb-4">
          Ureshii Partner
        </Text>
        
        <Text className="text-xl text-gray-300 text-center mb-2">
          うれしいパートナー
        </Text>

        {/* Subtitle */}
        <Text className="text-lg text-gray-400 text-center mb-12 max-w-md">
          AI-Powered Coding Assistant meets Interactive Anime Characters
        </Text>

        {/* CTA Buttons */}
        <View className="flex-row gap-4 mb-8">
          <Pressable
            onPress={onStartCoding}
            className="bg-primary px-8 py-4 rounded-full shadow-lg active:opacity-80"
          >
            <Text className="text-white font-bold text-lg">Start Coding</Text>
          </Pressable>

          <Pressable
            onPress={onMeetCharacters}
            className="bg-secondary px-8 py-4 rounded-full shadow-lg active:opacity-80"
          >
            <Text className="text-white font-bold text-lg">Meet Characters</Text>
          </Pressable>
        </View>

        {/* Features Preview */}
        <View className="flex-row gap-6 mt-8">
          <View className="items-center">
            <Text className="text-3xl mb-2">🤖</Text>
            <Text className="text-gray-400 text-sm">AI Assistant</Text>
          </View>
          <View className="items-center">
            <Text className="text-3xl mb-2">🎨</Text>
            <Text className="text-gray-400 text-sm">Beautiful UI</Text>
          </View>
          <View className="items-center">
            <Text className="text-3xl mb-2">⚡</Text>
            <Text className="text-gray-400 text-sm">Fast Deploy</Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
