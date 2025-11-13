import React from 'react';
import { View, Text, Pressable } from 'react-native';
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
            <Pressable className="px-4 py-2 rounded-full bg-primary active:opacity-80">
              <Text className="text-white font-semibold">Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </BlurView>
    </View>
  );
}
