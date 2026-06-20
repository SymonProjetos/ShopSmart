import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import TabRoutes from './TabRoutes';
import LoginScreen from '../screens/Login/LoginScreen';
import RegisterScreen from '../screens/Register/RegisterScreen';
import ForgotPasswordScreen from '../screens/ForgotPassword/ForgotPasswordScreen';
import ProductDetailsScreen from '../screens/ProductDetails/ProductDetailsScreen';
import ProductEstablishmentRegistrationScreen from '../screens/ProductEstablishmentCreation/ProductEstablishmentRegistrationScreen';
import EstablishmentDetailsScreen from '../screens/EstablishmentDetails/EstablishmentDetailsScreen';
import ProductIndicatorsScreen from '../screens/ProductIndicators/ProductIndicatorsScreen';
import ListDetailsScreen from '../screens/ListDetails/ListDetailsScreen';
import EditProfileScreen from '../screens/EditProfile/EditProfileScreen';
import SearchScreen from '../screens/Search/SearchScreen';
import DevMockItemsScreen from '../screens/DevTools/DevMockItemsScreen';

const Stack = createNativeStackNavigator();
const IS_DEV_MODE = process.env.EXPO_PUBLIC_DEV_MODE === 'true';

export default function Routes() {
  const { authenticatedUser } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!authenticatedUser ? (
        /* Rotas para usuários não autenticados */
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        </>
      ) : (
        /* Rotas para usuários logados */
        <>
          <Stack.Screen name="MainTabs" component={TabRoutes} />
          <Stack.Screen name="ListDetails" component={ListDetailsScreen} />
          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
          <Stack.Screen name="EstablishmentDetails" component={EstablishmentDetailsScreen} />
          <Stack.Screen name="ProductIndicators" component={ProductIndicatorsScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen
            name="ProductEstablishmentCreation"
            component={ProductEstablishmentRegistrationScreen}
          />
          {IS_DEV_MODE && <Stack.Screen name="DevMockItems" component={DevMockItemsScreen} />}
        </>
      )}
    </Stack.Navigator>
  );
}
