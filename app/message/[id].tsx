import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { messages } from '../../messages';

export default function Message() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const message = messages.find((candidate) => candidate.id === id);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}>
      <Text style={[styles.body, { backgroundColor: message?.color }]}>{message?.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  body: { fontSize: 17, padding: 20, borderRadius: 12, overflow: 'hidden' },
});
