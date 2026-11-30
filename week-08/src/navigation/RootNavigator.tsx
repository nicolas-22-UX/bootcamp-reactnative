import React, { useEffect } from 'react';
import { ActivityIndicator, Button, Text, View } from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { COLORS } from '../theme';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
export function RootNavigator(): React.JSX.Element {
  const { isAuthenticated, restoring, restoreError, restore } = useAuthStore();
  useEffect(() => { void Promise.resolve(useAuthStore.persist.rehydrate()).then(() => restore()).catch(() => restore()); }, [restore]);
  if (restoring) return <View style={{ flex: 1, justifyContent: 'center', backgroundColor: COLORS.background }}><ActivityIndicator size="large" /></View>;
  if (restoreError) return <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 16, backgroundColor: COLORS.background }}><Text style={{ color: COLORS.text }}>{restoreError}</Text><Button title="Reintentar" onPress={() => { void restore(); }} /><Button title="Eliminar sesión" onPress={() => { void useAuthStore.getState().logout(); }} /></View>;
  return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
}
