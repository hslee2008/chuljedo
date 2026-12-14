import { Stack } from "expo-router";

export default function DashboardLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="exam" />
      <Stack.Screen name="index" />
      <Stack.Screen name="school" />
      <Stack.Screen name="upload" />
    </Stack>
  );
}
