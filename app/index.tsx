import { router } from 'expo-router';
import { View, Text, Button, ScrollView } from 'react-native';
import { styles, usePantry } from '../lib/pantry';
import { gbp } from '../lib/receipt';

export default function DashboardScreen() {
  const { items, remove } = usePantry();
  const sum = items.reduce((total, row) => total + row.pence, 0);
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.title}>{items.length ? 'In the pantry' : 'Start a grocery list'}</Text>
      <Text style={styles.copy}>
        {items.length ? 'Value of remaining items' : 'Try the sample receipt or type your own grocery lines.'}
      </Text>
      {!!items.length && <Text style={styles.title}>{gbp(sum)}</Text>}
      <Button title="Add via receipt" color="#096545" onPress={() => router.push('/receipt')} />
      {!!items.length && (
        <View style={styles.panel}>
          {items.map(({ name, pence }, index) => (
            <View key={index} style={styles.row}>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.price}>{gbp(pence)}</Text>
              <Text accessibilityRole="button" accessibilityLabel={'Remove ' + name}
                style={styles.link} onPress={() => remove(index)}>Used</Text>
            </View>
          ))}
        </View>
      )}
      <Text style={styles.copy}>Session only. Closing or reloading the app clears your list.</Text>
    </ScrollView>
  );
}
