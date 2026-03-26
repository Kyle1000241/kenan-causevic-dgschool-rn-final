import React from 'react';
import { FlatList } from 'react-native';
import FoodItem from '../components/FoodItem';
import { predjela } from '../data/menuData';

export default function PredjelaScreen({ navigation }) {
  return (
    <FlatList
      data={predjela}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <FoodItem item={item} navigation={navigation} />
      )}
    />
  );
}