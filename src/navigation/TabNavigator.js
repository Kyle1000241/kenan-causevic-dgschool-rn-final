import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import PredjelaScreen from '../screens/PredjelaScreen';
import GlavnaJelaScreen from '../screens/GlavnaJelaScreen';

const Tab = createMaterialTopTabNavigator();

export default function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#fff',
          elevation: 0,
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#E8572A',
          height: 3,
          borderRadius: 2,
        },
        tabBarActiveTintColor: '#E8572A',
        tabBarInactiveTintColor: '#999',
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '700',
          textTransform: 'none',
          letterSpacing: 0.5,
        },
      }}
    >
      <Tab.Screen name="Predjela" component={PredjelaScreen} />
      <Tab.Screen name="Glavna jela" component={GlavnaJelaScreen} />
    </Tab.Navigator>
  );
}