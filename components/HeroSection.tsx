import React, { useEffect } from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  FadeInDown, 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming,
  withSequence,
  Easing
} from 'react-native-reanimated';

interface HeroSectionProps {
  onStartCoding?: () => void;
  onMeetCharacters?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Floating particle component
const FloatingParticle = ({ delay = 0, duration = 3000 }: { delay?: number; duration?: number }) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(-30, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: duration / 2, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
    
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: duration / 2 }),
        withTiming(0.2, { duration: duration / 2 })
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text style={animatedStyle} className="text-2xl absolute">
      ✨
    </Animated.Text>
  );
};

export default function HeroSection({ onStartCoding, onMeetCharacters }: HeroSectionProps) {
  const logoScale = useSharedValue(1);

  useEffect(() => {
    logoScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  return (
    <View className="min-h-screen bg-background px-6 pt-20 pb-12 items-center justify-center relative overflow-hidden">
      {/* Floating Particles */}
      <View className="absolute top-20 left-10">
        <FloatingParticle delay={0} duration={3000} />
      </View>
      <View className="absolute top-40 right-16">
        <FloatingParticle delay={500} duration={3500} />
      </View>
      <View className="absolute top-60 left-20">
        <FloatingParticle delay={1000} duration={4000} />
      </View>
      <View className="absolute top-80 right-10">
        <FloatingParticle delay={1500} duration={3200} />
      </View>
      <View className="absolute bottom-40 left-16">
        <FloatingParticle delay={2000} duration={3800} />
      </View>
      <View className="absolute bottom-60 right-20">
        <FloatingParticle delay={2500} duration={3300} />
      </View>

      <Animated.View entering={FadeInDown.delay(200).duration(800)} className="items-center z-10">
        {/* Logo with Gradient */}
        <Animated.View style={logoAnimatedStyle}>
          <LinearGradient
            colors={['#6366F1', '#EC4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="w-32 h-32 rounded-full items-center justify-center mb-8 shadow-2xl"
          >
            <Text className="text-6xl">🎭</Text>
          </LinearGradient>
        </Animated.View>

        {/* Title */}
        <Text className="text-5xl font-bold text-white text-center mb-4">
          Ureshii Partner
        </Text>
        
        <Text className="text-xl text-gray-300 text-center mb-2">
          うれしいパートナー
        </Text>

        {/* Subtitle */}
        <Text className="text-lg text-gray-400 text-center mb-12 max-w-md px-4">
          AI-Powered Coding Assistant meets Interactive Anime Characters
        </Text>

        {/* CTA Buttons */}
        <View className="flex-row gap-4 mb-8">
          <AnimatedPressable
            onPress={onStartCoding}
            entering={FadeInDown.delay(400).duration(600)}
          >
            <LinearGradient
              colors={['#6366F1', '#8B5CF6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="px-8 py-4 rounded-full shadow-lg"
            >
              <Text className="text-white font-bold text-lg">Start Coding</Text>
            </LinearGradient>
          </AnimatedPressable>

          <AnimatedPressable
            onPress={onMeetCharacters}
            entering={FadeInDown.delay(500).duration(600)}
          >
            <LinearGradient
              colors={['#EC4899', '#F43F5E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="px-8 py-4 rounded-full shadow-lg"
            >
              <Text className="text-white font-bold text-lg">Meet Characters</Text>
            </LinearGradient>
          </AnimatedPressable>
        </View>

        {/* Features Preview */}
        <Animated.View 
          entering={FadeInDown.delay(600).duration(600)}
          className="flex-row gap-6 mt-8"
        >
          <View className="items-center">
            <View className="w-14 h-14 rounded-2xl bg-primary/20 items-center justify-center mb-2 border border-primary/30">
              <Text className="text-3xl">🤖</Text>
            </View>
            <Text className="text-gray-400 text-sm">AI Assistant</Text>
          </View>
          <View className="items-center">
            <View className="w-14 h-14 rounded-2xl bg-secondary/20 items-center justify-center mb-2 border border-secondary/30">
              <Text className="text-3xl">🎨</Text>
            </View>
            <Text className="text-gray-400 text-sm">Beautiful UI</Text>
          </View>
          <View className="items-center">
            <View className="w-14 h-14 rounded-2xl bg-accent/20 items-center justify-center mb-2 border border-accent/30">
              <Text className="text-3xl">⚡</Text>
            </View>
            <Text className="text-gray-400 text-sm">Fast Deploy</Text>
          </View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}