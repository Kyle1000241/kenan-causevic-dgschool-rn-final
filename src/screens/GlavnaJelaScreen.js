import React from 'react';
import { FlatList } from 'react-native';
import FoodItem from '../components/FoodItem';
import { glavnaJela } from '../data/menuData';

export default function GlavnaJelaScreen({ navigation }) {
  return (
    <FlatList
      data={glavnaJela}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <FoodItem item={item} navigation={navigation} />
      )}
    />
  );
}