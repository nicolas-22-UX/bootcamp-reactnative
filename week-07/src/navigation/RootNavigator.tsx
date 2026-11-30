import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../theme';
import { HomeScreen } from '../screens/HomeScreen';
import { CreateScreen } from '../screens/CreateScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import type { RootStackParamList } from './types';
const Stack = createNativeStackNavigator<RootStackParamList>();
export function RootNavigator(): React.JSX.Element {
  return <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.background }, headerTintColor: COLORS.text }}>
    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Proyectos' }} />
    <Stack.Screen name="Create" component={CreateScreen} options={{ title: 'Nuevo proyecto' }} />
    <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Preferencias' }} />
  </Stack.Navigator>;
}
