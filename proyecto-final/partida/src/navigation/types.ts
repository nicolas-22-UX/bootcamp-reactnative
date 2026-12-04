import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type InicioStackParamList = {
  Lista: undefined;
  Detalle: { id: number };
};

export type TabsParamList = {
  Inicio: NavigatorScreenParams<InicioStackParamList>;
  Favoritos: undefined;
  Crear: undefined;
  Panel: undefined;
};

export type ListaScreenProps = NativeStackScreenProps<InicioStackParamList, 'Lista'>;
export type DetalleScreenProps = NativeStackScreenProps<InicioStackParamList, 'Detalle'>;
export type CrearScreenProps = BottomTabScreenProps<TabsParamList, 'Crear'>;
