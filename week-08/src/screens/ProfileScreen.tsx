import React, { useState } from 'react';
import { Button, Text, View } from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { api } from '../services/api';
import { COLORS } from '../theme';
export function ProfileScreen(): React.JSX.Element {
  const { user, logout } = useAuthStore();
  const [message, setMessage] = useState('');
  async function verify() {
    try { await api.get('/auth/me'); setMessage('Sesión verificada por el servidor.'); }
    catch { setMessage('No se pudo verificar la sesión.'); }
  }
  async function signOut() { try { await logout(); } catch { setMessage('No se pudieron eliminar los datos seguros.'); } }
  return <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 20, gap: 16 }}><Text style={{ color: COLORS.text, fontSize: 20 }}>{user?.firstName} {user?.lastName}</Text><Text style={{ color: COLORS.text }}>{user?.email}</Text><Text style={{ color: COLORS.textSecondary }}>Usuario: {user?.username}</Text><Button title="Verificar sesión" onPress={() => { void verify(); }} /><Button title="Cerrar sesión" onPress={() => { void signOut(); }} />{!!message && <Text style={{ color: COLORS.text }}>{message}</Text>}</View>;
}
