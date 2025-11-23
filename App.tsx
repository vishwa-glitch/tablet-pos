import React from 'react';
import { View, SafeAreaView, StatusBar } from 'react-native';
import { Cart } from './src/components/Cart';
import { Menu } from './src/components/Menu';

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <StatusBar barStyle="light-content" backgroundColor="#111111" />
      <View className="flex-1 flex-row">
        <View className="w-[35%] border-r border-gray-700">
          <Cart />
        </View>
        <View className="flex-1">
          <Menu />
        </View>
      </View>
    </SafeAreaView>
  );
}
