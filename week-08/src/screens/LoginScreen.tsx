import React, { useState } from 'react';
import { ActivityIndicator, Button, ScrollView, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { FormField } from '../components/FormField';
import { loginSchema, type LoginData } from '../schemas/authSchema';
import { useAuthStore } from '../stores/authStore';
import { COLORS } from '../theme';
import type { AuthStackParamList } from '../navigation/types';
export function LoginScreen(): React.JSX.Element {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const login = useAuthStore(state => state.login);
  const [message, setMessage] = useState('');
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginData>({ resolver: zodResolver(loginSchema), defaultValues: { username: '', password: '' } });
  async function submit(data: LoginData) {
    setMessage('');
    try { await login(data); }
    catch (error) { setMessage(axios.isAxiosError(error) && [400, 401].includes(error.response?.status ?? 0) ? 'Usuario o contraseña incorrectos.' : 'No se pudo iniciar sesión. Comprueba la conexión.'); }
  }
  return <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }} contentContainerStyle={{ padding: 20, gap: 14 }} keyboardShouldPersistTaps="handled">
    <Text style={{ color: COLORS.text, fontSize: 22, fontWeight: '700' }}>Equipo de proyectos</Text>
    <FormField control={control} name="username" label="Usuario" autoCapitalize="none" autoCorrect={false} errorMessage={errors.username?.message} />
    <FormField control={control} name="password" label="Contraseña" secureTextEntry errorMessage={errors.password?.message} />
    {!!message && <Text accessibilityRole="alert" style={{ color: COLORS.errorLight }}>{message}</Text>}
    {isSubmitting ? <ActivityIndicator /> : <Button title="Entrar" onPress={handleSubmit(submit)} />}
    <Button title="Práctica OAuth con GitHub" onPress={() => navigation.navigate('OAuth')} />
  </ScrollView>;
}
