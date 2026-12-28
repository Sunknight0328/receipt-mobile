import { useRef, useState } from 'react';
import { router } from 'expo-router';
import { View, Text, TextInput, Button, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { gbp, parseReceipt, sample } from '../lib/receipt';
import { styles, usePantry } from '../lib/pantry';

export default function ReceiptScreen() {
  const [text, setText] = useState(sample);
  const { append } = usePantry();
  const saved = useRef(false);
  const { items, errors, sum, canSave } = parseReceipt(text);
  function confirm() {
    if (!canSave || saved.current) return;
    saved.current = true;
    append(items);
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Grocery lines</Text>
        <Text style={styles.copy}>Use one item and its final GBP price per line. Add a Total line to check the sum.</Text>
        <TextInput accessibilityLabel="Receipt text" multiline value={text} onChangeText={setText}
          maxLength={3000} autoCorrect={false} textAlignVertical="top"
          style={[styles.panel, styles.copy, { minHeight: 144 }]} />
        <View style={styles.row}>
          <Text accessibilityRole="button" style={styles.link} onPress={() => setText('')}>Clear</Text>
          <Text accessibilityRole="button" style={styles.link} onPress={() => setText(sample)}>Use sample</Text>
        </View>
        {errors.map(message => <Text key={message} style={styles.error}>{message}</Text>)}
        <View style={styles.panel}>
          {items.map(({ name, pence }, index) => (
            <View style={styles.row} key={index}>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.price}>{gbp(pence)}</Text>
            </View>
          ))}
          <View style={styles.row}>
            <Text style={styles.name}>Item total</Text>
            <Text style={styles.price}>{gbp(sum)}</Text>
          </View>
        </View>
        <Button title="Confirm and add" color="#096545" disabled={!canSave} onPress={confirm} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
