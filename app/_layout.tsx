import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: 'transparent' } }}>
      <Stack.Screen name="index" options={{ title: 'Inbox' }} />
      <Stack.Screen
        name="message/[id]"
        options={({ route }) => ({
          title: `Message ${(route.params as { id: string }).id}`,
        })}
      />
    </Stack>
  );
}
