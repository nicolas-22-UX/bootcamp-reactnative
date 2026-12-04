import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFavoritos } from '../stores/favoritosStore';
import { theme } from '../theme';
import type { Proyecto } from '../types';

interface Props {
  item: Proyecto;
  onPress?: () => void;
}

export function TarjetaProyecto({ item, onPress }: Props): React.JSX.Element {
  const toggle = useFavoritos((s) => s.toggle);
  const ids = useFavoritos((s) => s.ids);
  const esFavorito = ids.includes(item.id);

  return (
    <View style={styles.fila}>
      <Pressable onPress={onPress} style={styles.contenido} accessibilityRole="button">
        <View style={styles.avatar}>
          <Text style={styles.inicial}>{item.nombre.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.nombre} numberOfLines={1}>
            {item.nombre}
          </Text>
          <Text style={styles.detalle} numberOfLines={1}>
            {item.cliente} · Presupuesto: {item.presupuesto}
          </Text>
          <Text style={styles.etiqueta}>{item.estado}</Text>
        </View>
      </Pressable>
      <Pressable
        onPress={() => toggle(item.id)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        <Text style={styles.estrella}>{esFavorito ? '★' : '☆'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
  },
  contenido: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inicial: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: '700' },
  info: { flex: 1, gap: 2 },
  nombre: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: '600' },
  detalle: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
  etiqueta: { color: theme.colors.warning, fontSize: theme.fontSize.xs, textTransform: 'uppercase' },
  estrella: { color: theme.colors.warning, fontSize: 26 },
});
