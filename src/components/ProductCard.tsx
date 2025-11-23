import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Product } from '../data/data';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(product)}
      className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700"
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: product.image }}
        className="w-full h-32"
        resizeMode="cover"
      />
      <View className="p-3">
        <Text className="text-white font-medium text-sm mb-2" numberOfLines={2}>
          {product.name}
        </Text>
        <View className="flex-row justify-between items-center">
          <Text className="text-white font-bold text-base">
            ${product.price.toFixed(2)}
          </Text>
          <View className={`px-2 py-1 rounded ${product.inStock ? 'bg-green-900' : 'bg-red-900'}`}>
            <Text className={`text-xs ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
