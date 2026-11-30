import React, { useEffect, useState } from 'react';
import { Button, ScrollView, Text, TextInput } from 'react-native';
import { makeRedirectUri, useAuthRequest } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { COLORS } from '../theme';
WebBrowser.maybeCompleteAuthSession();
const discovery = { authorizationEndpoint: 'https://github.com/login/oauth/authorize', tokenEndpoint: 'https://github.com/login/oauth/access_token' };
const redirectUri = makeRedirectUri({ scheme: 'bootcampauth08' });
export function OAuthScreen(): React.JSX.Element {
  const [clientId, setClientId] = useState('');
  const [message, setMessage] = useState('Configura el client ID público de tu GitHub App.');
  const [request, response, promptAsync] = useAuthRequest({ clientId, redirectUri, scopes: [], usePKCE: true }, discovery);
  useEffect(() => {
    if (response?.type === 'success') setMessage(response.params.code ? 'Autorización recibida. El intercambio requiere un servidor propio.' : 'La respuesta no contiene un código.');
    else if (response?.type === 'cancel' || response?.type === 'dismiss') setMessage('Autorización cancelada.');
    else if (response?.type === 'error') setMessage('No se pudo completar la autorización.');
  }, [response]);
  return <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }} contentContainerStyle={{ padding: 20, gap: 16 }}><Text style={{ color: COLORS.text }}>Práctica independiente de la sesión DummyJSON. Configura esta URI en tu GitHub App:</Text><Text selectable style={{ color: COLORS.accentLight }}>{redirectUri}</Text><TextInput value={clientId} onChangeText={setClientId} autoCapitalize="none" placeholder="Client ID público" placeholderTextColor={COLORS.textMuted} style={{ color: COLORS.text, backgroundColor: COLORS.card, padding: 12 }} /><Button title="Autorizar con GitHub" disabled={!request || !clientId.trim()} onPress={() => { void promptAsync(); }} /><Text style={{ color: COLORS.text }}>{message}</Text></ScrollView>;
}
