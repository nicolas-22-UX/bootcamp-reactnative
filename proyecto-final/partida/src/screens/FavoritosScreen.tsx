import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { TarjetaProyecto } from '../components/TarjetaProyecto';
import { useLista } from '../hooks/useProyectos';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { TabsParamList } from '../navigation/types';
import { useFavoritos } from '../stores/favoritosStore';
import { theme } from '../theme';

export function FavoritosScreen({ navigation }: BottomTabScreenProps<TabsParamList, 'Favoritos'>): React.JSX.Element {
  const ids = useFavoritos((s) => s.ids);
  const { data } = useLista();
  const favoritos = (data ?? []).filter((x) => ids.includes(x.id));

  return (
    <View style={styles.contenedor}>
      <Text style={styles.contador}>
        {ids.length} {ids.length === 1 ? 'favorito' : 'favoritos'}
      </Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TarjetaProyecto item={item} onPress={() => navigation.navigate('Inicio', { screen: 'Detalle', params: { id: item.id } })} />
        )}
        ListEmptyComponent={<Text style={styles.vacio}>Aún no tienes favoritos. Toca ☆ en la lista.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: theme.spacing.md, backgroundColor: theme.colors.background },
  contador: { color: theme.colors.textSecondary, marginBottom: theme.spacing.md },
  vacio: { color: theme.colors.textMuted, textAlign: 'center', marginTop: theme.spacing.xl },
});
