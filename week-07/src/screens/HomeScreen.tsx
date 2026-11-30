import React from 'react';
import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useItems } from '../hooks/useItems';
import { usePreferences } from '../hooks/usePreferences';
import type { RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme';
export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data, isLoading, isError, refetch } = useItems();
  const { sortOrder, compactMode, itemsPerPage } = usePreferences();
  const projects = [...(data?.projects ?? [])].sort((a, b) => a.name.localeCompare(b.name, 'es') * (sortOrder === 'asc' ? 1 : -1)).slice(0, itemsPerPage);
  return <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 16, gap: 10 }}>
    <Button title="Nuevo proyecto" onPress={() => navigation.navigate('Create')} />
    <Button title="Preferencias" onPress={() => navigation.navigate('Settings')} />
    {data?.offline && <Text style={{ color: COLORS.warning }}>Mostrando datos sin red</Text>}
    {isLoading && <ActivityIndicator />}
    {isError && <><Text style={{ color: COLORS.errorLight }}>No se pudo cargar la lista ni recuperar una copia local.</Text><Button title="Reintentar" onPress={() => { void refetch(); }} /></>}
    <FlatList data={projects} keyExtractor={item => String(item.id)} ListEmptyComponent={!isLoading && !isError ? <Text style={{ color: COLORS.text }}>No hay proyectos.</Text> : null}
      renderItem={({ item }) => <View style={{ padding: 12, marginBottom: 8, backgroundColor: COLORS.card, borderRadius: 8 }}><Text style={{ color: COLORS.text, fontWeight: '700' }}>{item.name}</Text>{!compactMode && <Text style={{ color: COLORS.textSecondary }}>{item.client} · {item.subtitle}</Text>}</View>} />
  </View>;
}
