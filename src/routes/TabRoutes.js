import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/Home/HomeScreen';
import SearchScreen from '../screens/Search/SearchScreen';
import ListManagementScreen from '../screens/ListManagement/ListManagementScreen';
import IndicatorsScreen from '../screens/Indicators/IndicatorsScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator();

const tabConfig = {
  activeColor: '#091e2d',
  inactiveColor: '#BDC3C7',
  iconSize: 28,
};

export default function TabRoutes() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: tabConfig.activeColor,
        tabBarInactiveTintColor: tabConfig.inactiveColor,
        tabBarStyle: tabStyles.tabBar,
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === 'Início') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Busca') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Listas') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Indicadores') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={tabConfig.iconSize} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Busca" component={SearchScreen} />
      <Tab.Screen name="Listas" component={ListManagementScreen} />
      <Tab.Screen name="Indicadores" component={IndicatorsScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const tabStyles = {
  tabBar: {
    backgroundColor: '#ffffff',
    borderTopWidth: 0,
    paddingHorizontal: 15,
    paddingTop: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
};
