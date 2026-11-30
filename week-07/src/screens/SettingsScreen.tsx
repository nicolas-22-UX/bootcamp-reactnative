import React, { useEffect, useState } from 'react';
import { Button, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { usePreferences } from '../hooks/usePreferences';
import { COLORS } from '../theme';
const secureKey = 'project-access-code';
export function SettingsScreen(): React.JSX.Element {
  const { sortOrder, setSortOrder, compactMode, setCompactMode, itemsPerPage, setItemsPerPage } = usePreferences();
  const [code, setCode] = useState('');
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => { void SecureStore.getItemAsync(secureKey).then(value => setSaved(value !== null)).catch(() => setMessage('No se pudo leer el almacenamiento seguro.')); }, []);
  async function saveCode() {
    if (!code.trim()) { setMessage('Escribe un código de acceso.'); return; }
    try { await SecureStore.setItemAsync(secureKey, code); setCode(''); setSaved(true); setMessage('Código guardado de forma segura.'); }
    catch { setMessage('No se pudo guardar el código.'); }
  }
  async function deleteCode() {
    try { await SecureStore.deleteItemAsync(secureKey); setSaved(false); setMessage('Código eliminado.'); }
    catch { setMessage('No se pudo eliminar el código.'); }
  }
  return <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }} contentContainerStyle={{ padding: 16, gap: 16 }}>
    <Text style={{ color: COLORS.text }}>Orden descendente</Text><Switch value={sortOrder === 'desc'} onValueChange={value => setSortOrder(value ? 'desc' : 'asc')} />
    <Text style={{ color: COLORS.text }}>Modo compacto</Text><Switch value={compactMode} onValueChange={setCompactMode} />
    <Text style={{ color: COLORS.text }}>Proyectos visibles: {itemsPerPage}</Text><View style={{ flexDirection: 'row', gap: 8 }}>{[5, 10, 20].map(n => <Button key={n} title={String(n)} onPress={() => setItemsPerPage(n)} />)}</View>
    <Text style={{ color: COLORS.text }}>Código de acceso: {saved ? 'guardado' : 'sin guardar'}</Text>
    <TextInput value={code} onChangeText={setCode} secureTextEntry placeholder="Código de acceso" placeholderTextColor={COLORS.textMuted} style={{ color: COLORS.text, backgroundColor: COLORS.card, padding: 12 }} />
    <Button title="Guardar código" onPress={() => { void saveCode(); }} /><Button title="Eliminar código" onPress={() => { void deleteCode(); }} />
    {!!message && <Text style={{ color: COLORS.text }}>{message}</Text>}
  </ScrollView>;
}
