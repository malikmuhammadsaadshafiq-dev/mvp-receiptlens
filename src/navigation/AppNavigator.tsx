import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import ScanScreen from '../screens/ScanScreen';
import ReceiptDetailScreen from '../screens/ReceiptDetailScreen';
import SplitScreen from '../screens/SplitScreen';
import { COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.background,
        },
        headerTintColor: COLORS.black,
        headerTitleStyle: {
          fontFamily: 'Archivo-Bold',
          fontSize: 20,
        },
        contentStyle: {
          backgroundColor: COLORS.background,
        },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'RECEIPTS' }}
      />
      <Stack.Screen 
        name="Scan" 
        component={ScanScreen} 
        options={{ title: 'SCAN RECEIPT' }}
      />
      <Stack.Screen 
        name="ReceiptDetail" 
        component={ReceiptDetailScreen} 
        options={{ title: 'RECEIPT DETAILS' }}
      />
      <Stack.Screen 
        name="Split" 
        component={SplitScreen} 
        options={{ title: 'SPLIT BILL' }}
      />
    </Stack.Navigator>
  );
}