import React from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '../navigation/types';
import type { Project } from '../types';
import { COLORS } from '../theme';
const projects: Project[] = [
  { id: '1', name: 'Portal de clientes', client: 'Cliente de ejemplo', status: 'active' },
  { id: '2', name: 'Aplicación de entregas', client: 'Cliente de ejemplo', status: 'warranty' },
  { id: '3', name: 'Panel de seguimiento', client: 'Cliente de ejemplo', status: 'paused' },
];
export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  return <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 16, gap: 12 }}><Text style={{ color: COLORS.textSecondary }}>Proyectos de ejemplo del equipo</Text><Button title="Ver perfil" onPress={() => navigation.navigate('Profile')} /><FlatList data={projects} keyExtractor={item => item.id} renderItem={({ item }) => <View style={{ backgroundColor: COLORS.card, padding: 16, marginTop: 8, borderRadius: 8 }}><Text style={{ color: COLORS.text, fontWeight: '700' }}>{item.name}</Text><Text style={{ color: COLORS.textSecondary }}>{item.client} · {item.status}</Text></View>} /></View>;
}
