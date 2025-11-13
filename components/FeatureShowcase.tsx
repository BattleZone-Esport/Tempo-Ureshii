import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';

const features = [
  {
    icon: '🤖',
    title: 'AI Coding Assistant',
    description: 'Free AI-powered coding help using advanced language models',
    colors: ['#6366F1', '#8B5CF6'],
  },
  {
    icon: '🎭',
    title: 'Character Roleplay',
    description: 'Chat with 40+ anime characters with unique personalities',
    colors: ['#EC4899', '#F43F5E'],
  },
  {
    icon: '⚡',
    title: 'One-Click Deploy',
    description: 'Deploy your projects to production instantly with Vercel',
    colors: ['#10B981', '#14B8A6'],
  },
];

export default function FeatureShowcase() {
  return (
    <View className="bg-background px-6 py-16">
      <Animated.View entering={FadeInUp.delay(400).duration(800)}>
        <Text className="text-4xl font-bold text-white text-center mb-4">
          Why Ureshii Partner?
        </Text>
        <Text className="text-gray-400 text-center mb-12 max-w-md mx-auto">
          Everything you need to code, create, and connect
        </Text>

        <View className="gap-6">
          {features.map((feature, index) => (
            <Animated.View
              key={index}
              entering={FadeInUp.delay(500 + index * 150).duration(600)}
            >
              <View className="bg-surface/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 shadow-xl">
                {/* Icon with Gradient Background */}
                <LinearGradient
                  colors={[`${feature.colors[0]}33`, `${feature.colors[1]}33`]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="w-16 h-16 rounded-2xl items-center justify-center mb-4"
                  style={{ borderWidth: 1, borderColor: `${feature.colors[0]}66` }}
                >
                  <Text className="text-4xl">{feature.icon}</Text>
                </LinearGradient>

                {/* Title */}
                <Text className="text-white text-2xl font-bold mb-3">
                  {feature.title}
                </Text>

                {/* Description */}
                <Text className="text-gray-400 text-base leading-6">
                  {feature.description}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>
      </Animated.View>
    </View>
  );
}