import React from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

const features = [
  {
    icon: '🤖',
    title: 'AI Coding Assistant',
    description: 'Free AI-powered coding help using advanced language models',
    gradient: 'from-primary to-purple-600',
  },
  {
    icon: '🎭',
    title: 'Character Roleplay',
    description: 'Chat with 40+ anime characters with unique personalities',
    gradient: 'from-secondary to-pink-600',
  },
  {
    icon: '⚡',
    title: 'One-Click Deploy',
    description: 'Deploy your projects to production instantly with Vercel',
    gradient: 'from-accent to-green-600',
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
                {/* Icon */}
                <View className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 items-center justify-center mb-4 border border-primary/30">
                  <Text className="text-4xl">{feature.icon}</Text>
                </View>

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
