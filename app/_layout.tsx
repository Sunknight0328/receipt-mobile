import { Stack } from 'expo-router';
import { PantryProvider } from '../lib/pantry';

export default function RootLayout() {
  return (
    <PantryProvider>
      <Stack screenOptions={{ headerTintColor: '#16362e', contentStyle: { backgroundColor: '#f1f6f0' } }}>
        <Stack.Screen name="index" options={{ title: 'Receipt Pantry' }} />
        <Stack.Screen name="receipt" options={{ title: 'Review receipt' }} />
      </Stack>
    </PantryProvider>
  );
}
