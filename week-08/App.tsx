import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RootNavigator } from './src/navigation/RootNavigator';
export default function App(): React.JSX.Element { return <SafeAreaProvider><NavigationContainer><StatusBar style="light" /><RootNavigator /></NavigationContainer></SafeAreaProvider>; }
