import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { Product } from '../data/data';
import { ProductCard } from './ProductCard';
import { ItemDetailsModal } from './ItemDetailsModal';
import { useProducts } from '../hooks/useProducts';

export const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const { products, categories, loading } = useProducts();

  const filteredProducts = products.filter(
    product => product.categoryId === selectedCategory
  );

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator size="large" color="#10b981" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black p-4">
      <View className="mb-4">
        <Text className="text-white text-2xl font-bold mb-4">Order Line</Text>
        <View className="mb-4">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="flex-row"
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 mr-3 rounded-full ${
                  selectedCategory === category.id
                    ? 'bg-green-600'
                    : 'bg-gray-800'
                }`}
              >
                <Text
                  className={`font-medium text-sm ${
                    selectedCategory === category.id
                      ? 'text-white'
                      : 'text-gray-400'
                  }`}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={{ gap: 16 }}
        contentContainerStyle={{ gap: 16 }}
        renderItem={({ item }) => (
          <View style={{ flex: 1 }}>
            <ProductCard
              product={item}
              onPress={handleProductPress}
            />
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      <ItemDetailsModal
        visible={modalVisible}
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </View>
  );
};
