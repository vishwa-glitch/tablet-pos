import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { CartItem as CartItemType } from '../store/cartStore';

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onRemove }) => {
  const itemTotal = item.product.price * item.quantity;

  return (
    <View className="bg-gray-800 rounded-lg p-3 mb-2 border border-gray-700">
      <View className="flex-row justify-between items-start">
        <View className="flex-1">
          <Text className="text-white font-medium text-sm">{item.product.name}</Text>
          {item.notes && (
            <Text className="text-gray-400 text-xs mt-1">{item.notes}</Text>
          )}
          <View className="flex-row items-center mt-2">
            <Text className="text-gray-400 text-sm">{item.quantity} x</Text>
            <Text className="text-gray-400 text-sm ml-2">${item.product.price.toFixed(2)}</Text>
          </View>
        </View>
        <View className="flex-row items-center">
          <Text className="text-white font-bold text-base mr-3">
            ${itemTotal.toFixed(2)}
          </Text>
          <TouchableOpacity
            onPress={() => onRemove(item.id)}
            className="p-1"
          >
            <X size={16} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
