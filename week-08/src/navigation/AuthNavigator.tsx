import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/LoginScreen';
import { OAuthScreen } from '../screens/OAuthScreen';
import { COLORS } from '../theme';
import type { AuthStackParamList } from './types';
const Stack = createNativeStackNavigator<AuthStackParamList>();
export function AuthNavigator(): React.JSX.Element { return <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.background }, headerTintColor: COLORS.text }}><Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Iniciar sesión' }} /><Stack.Screen name="OAuth" component={OAuthScreen} options={{ title: 'Práctica OAuth' }} /></Stack.Navigator>; }
