import { createContext, useContext, useState, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import type { Item } from './receipt';

type Pantry = {
  items: Item[];
  append: (rows: Item[]) => void;
  remove: (index: number) => void;
};
const PantryContext = createContext<Pantry | null>(null);

export function usePantry() {
  const pantry = useContext(PantryContext);
  if (!pantry) throw new Error('Missing pantry provider');
  return pantry;
}

export function PantryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const append = (rows: Item[]) => setItems(old => [...old, ...rows]);
  const remove = (index: number) => setItems(old => old.filter((_, i) => i !== index));
  return <PantryContext.Provider value={{ items, append, remove }}>{children}</PantryContext.Provider>;
}

export const styles = StyleSheet.create({
  page: { padding: 22, gap: 14, paddingBottom: 64 },
  title: { fontSize: 27, color: '#16362e', fontWeight: '700' },
  copy: { color: '#425a52', fontSize: 16, lineHeight: 24 },
  panel: { backgroundColor: 'white', padding: 16, gap: 16, borderRadius: 16 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  name: { flex: 1, fontSize: 16, color: '#17322d' },
  price: { fontSize: 16, fontWeight: '600', color: '#17322d', fontVariant: ['tabular-nums'] },
  link: { color: '#096545', fontSize: 16, fontWeight: '600', paddingVertical: 10 },
  error: { color: '#982f25', fontSize: 15, lineHeight: 21 },
});
