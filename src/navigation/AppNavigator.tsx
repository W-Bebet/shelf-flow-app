import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useState } from 'react';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ProductsScreen from '../screens/ProductsScreen';
import AddProductScreen from '../screens/AddProductScreen';
import GroupsScreen from '../screens/GroupsScreen';
import ExpirationScreen from '../screens/ExpirationScreen';
import ReportsScreen from '../screens/ReportsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  const [products, setProducts] = useState([
    {
      id: '1',
      name: 'Arroz Camil 5kg',
      barcode: '123456',
      quantity: 10,
      expirationDate: '10/05/2026',
    },
    {
      id: '2',
      name: 'Açúcar União 1kg',
      barcode: '654321',
      quantity: 5,
      expirationDate: '25/05/2026',
    },
  ]);

  return (
    <NavigationContainer>

      <Stack.Navigator>

        {/* LOGIN */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* HOME */}
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              products={products}
            />
          )}
        </Stack.Screen>

        {/* PRODUCTS */}
        <Stack.Screen name="Products">
          {(props) => (
            <ProductsScreen
              {...props}
              products={products}
              setProducts={setProducts}
            />
          )}
        </Stack.Screen>

        {/* ADD PRODUCT */}
        <Stack.Screen name="AddProduct">
          {(props) => (
            <AddProductScreen
              {...props}
              setProducts={setProducts}
            />
          )}
        </Stack.Screen>

        {/* GROUPS */}
        <Stack.Screen name="Groups">
          {(props) => (
            <GroupsScreen
              {...props}
              products={products}
            />
          )}
        </Stack.Screen>

        {/* EXPIRATION (🔥 ESSENCIAL PRA FUNCIONAR) */}
        <Stack.Screen name="Expiration">
          {(props) => (
            <ExpirationScreen
              {...props}
              products={products}
            />
          )}
        </Stack.Screen>

        {/* REPORTS */}
        <Stack.Screen name="Reports">
          {(props) => (
            <ReportsScreen
              {...props}
              products={products}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>

    </NavigationContainer>
  );
}