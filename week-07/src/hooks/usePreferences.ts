import { useMMKVBoolean, useMMKVNumber, useMMKVString } from 'react-native-mmkv';
import { storage } from '../storage/mmkv';

export type SortOrder = 'asc' | 'desc';
export function usePreferences() {
  const [order, setOrder] = useMMKVString('sortOrder', storage);
  const [compact, setCompact] = useMMKVBoolean('compactMode', storage);
  const [limit, setLimit] = useMMKVNumber('itemsPerPage', storage);
  return {
    sortOrder: (order === 'desc' ? 'desc' : 'asc') as SortOrder,
    setSortOrder: (value: SortOrder) => setOrder(value),
    compactMode: compact ?? false, setCompactMode: setCompact,
    itemsPerPage: limit === 5 || limit === 20 ? limit : 10,
    setItemsPerPage: (value: number) => setLimit(value),
  };
}
