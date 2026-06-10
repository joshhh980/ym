import { Stack } from 'expo-router';

export default function Dashboard() {

  return (
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
  )

}