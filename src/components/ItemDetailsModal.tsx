import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { Plus, Minus, X, Check } from 'lucide-react-native';
import { Product } from '../data/data';
import { useCartStore } from '../store/cartStore';

interface ItemDetailsModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
}

export const ItemDetailsModal: React.FC<ItemDetailsModalProps> = ({
  visible,
  product,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const addItem = useCartStore((state) => state.addItem);

  if (!product) return null;

  const handleAddToOrder = () => {
    if (product && quantity > 0) {
      addItem(product, quantity, notes);
      setQuantity(1);
      setNotes('');
      onClose();
    }
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/70 justify-center items-center">
        <View className="w-[60%] bg-gray-900 rounded-xl overflow-hidden">
          <View className="flex-row justify-between items-center p-4 border-b border-gray-800">
            <TouchableOpacity onPress={onClose} className="flex-row items-center">
              <Text className="text-gray-300 text-sm">← Back to Menu</Text>
            </TouchableOpacity>
            <View className="flex-row gap-3">
              <TouchableOpacity className="bg-red-600 px-5 py-2.5 rounded-lg justify-center items-center" onPress={onClose}>
                <X size={18} color="#ffffff" />
              </TouchableOpacity>
              <TouchableOpacity 
                className={`bg-green-600 px-6 py-2.5 rounded-lg flex-row items-center justify-center gap-2 ${!product.inStock ? 'opacity-50' : ''}`}
                onPress={handleAddToOrder}
                disabled={!product.inStock}
              >
                <Text className="text-white font-semibold text-base">Done</Text>
                <Check size={18} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>
          
          <ScrollView className="p-6" showsVerticalScrollIndicator={false}>
            <View className="flex-row items-center mb-6">
              <Image
                source={{ uri: product.image }}
                className="w-20 h-20 rounded-lg mr-4"
                resizeMode="cover"
              />
              <View className="flex-1">
                <Text className="text-white text-xl font-bold">{product.name}</Text>
                <Text className="text-gray-400 text-sm mt-1">Base ${product.price.toFixed(2)}</Text>
              </View>
            </View>
            
            <View className="mb-6">
              <Text className="text-gray-400 text-sm mb-3">Quantity</Text>
              <View className="flex-row items-center bg-gray-800 rounded-lg p-1 self-start">
                <TouchableOpacity
                  onPress={decrementQuantity}
                  className="p-3 rounded-lg"
                >
                  <Minus size={20} color="#6b7280" />
                </TouchableOpacity>
                <Text className="text-white text-lg font-bold mx-6">{quantity}</Text>
                <TouchableOpacity
                  onPress={incrementQuantity}
                  className="bg-blue-600 p-3 rounded-lg"
                >
                  <Plus size={20} color="#ffffff" />
                </TouchableOpacity>
              </View>
            </View>
            
            <View className="mb-6">
              <Text className="text-gray-400 text-sm mb-3">Notes</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="No onions..."
                placeholderTextColor="#6b7280"
                className="bg-gray-800 text-white p-4 rounded-lg"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
            
            <View className="flex-row justify-between items-center pt-4 border-t border-gray-800">
              <Text className="text-gray-400 text-lg">Total</Text>
              <Text className="text-white text-2xl font-bold">
                ${(product.price * quantity).toFixed(2)}
              </Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
