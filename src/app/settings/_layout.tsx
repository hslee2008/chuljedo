import { Stack, useRouter } from "expo-router";

export default function DashboardLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen
        name="team"
        options={{
          headerShown: true,
          headerTitle: "출제도 팀",
          headerBackTitle: "설정",
        }}
      />
    </Stack>
  );
}
