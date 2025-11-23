import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useCartStore } from '../store/cartStore';
import { CartItem } from './CartItem';

export const Cart: React.FC = () => {
  const { items, removeItem, getSubtotal, getTax, getTotal } = useCartStore();

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();

  return (
    <View className="flex-1 bg-gray-900 p-4">
      <Text className="text-white text-xl font-bold mb-4">Cart</Text>
      
      <ScrollView className="flex-1 mb-4" showsVerticalScrollIndicator={false}>
        {items.length === 0 ? (
          <View className="flex-1 justify-center items-center py-8">
            <Text className="text-gray-500 text-base">No items in cart</Text>
          </View>
        ) : (
          items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={removeItem}
            />
          ))
        )}
      </ScrollView>
      
      <View className="border-t border-gray-700 pt-4">
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-400">Subtotal</Text>
          <Text className="text-white font-medium">${subtotal.toFixed(2)}</Text>
        </View>
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-400">Tax</Text>
          <Text className="text-white font-medium">${tax.toFixed(2)}</Text>
        </View>
        <View className="flex-row justify-between mb-4 pt-2 border-t border-gray-700">
          <Text className="text-white text-lg font-bold">Total</Text>
          <Text className="text-white text-lg font-bold">${total.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity
          className={`bg-blue-600 rounded-lg p-4 items-center ${items.length === 0 ? 'opacity-50' : ''}`}
          disabled={items.length === 0}
        >
          <Text className="text-white font-bold text-lg">
            Pay ${total.toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
