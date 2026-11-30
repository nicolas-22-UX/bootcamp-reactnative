import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { COLORS } from '../theme';
import type { AppStackParamList } from './types';
const Stack = createNativeStackNavigator<AppStackParamList>();
export function AppNavigator(): React.JSX.Element { return <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.background }, headerTintColor: COLORS.text }}><Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Proyectos' }} /><Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} /></Stack.Navigator>; }
