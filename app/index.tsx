import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { messages } from '../messages';

export default function Inbox() {
  const router = useRouter();

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic">
      <Pressable style={styles.row} onPress={() => router.prefetch('/message/3')}>
        <Text style={[styles.subject, styles.action]}>Prefetch Message 3</Text>
      </Pressable>
      {messages.map((message) => (
        <Link key={message.id} href={`/message/${message.id}`} asChild>
          <Link.Trigger>
            <Pressable style={styles.row}>
              <Text style={styles.subject}>{message.subject}</Text>
            </Pressable>
          </Link.Trigger>
          <Link.Preview />
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    padding: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
    backgroundColor: 'white',
  },
  subject: { fontSize: 17 },
  action: { color: '#007aff' },
});
