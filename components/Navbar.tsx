import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

export default function Navbar() {
  return (
    <View className="absolute top-0 left-0 right-0 z-50">
      <BlurView intensity={80} tint="dark" className="border-b border-slate-700/50">
        <View className="flex-row items-center justify-between px-6 py-4">
          {/* Logo */}
          <View className="flex-row items-center gap-2">
            <Text className="text-2xl">🎭</Text>
            <Text className="text-white font-bold text-lg">Ureshii</Text>
          </View>

          {/* Auth Buttons */}
          <View className="flex-row gap-3">
            <Pressable className="px-4 py-2 rounded-full border border-slate-600 active:opacity-70">
              <Text className="text-white font-semibold">Sign In</Text>
            </Pressable>
            <Pressable className="active:opacity-80 overflow-hidden rounded-full">
              <LinearGradient
                colors={['#6366F1', '#EC4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="px-4 py-2"
              >
                <Text className="text-white font-semibold">Sign Up</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </BlurView>
    </View>
  );
}