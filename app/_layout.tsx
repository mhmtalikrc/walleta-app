import "../global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useSegments, Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import {
  PersistentUserProvider,
  usePersistentUser,
} from "@/context/PersistentUserContext";

const queryClient = new QueryClient();

function RootLayoutNav() {
  const { user, loading } = usePersistentUser();
  const segments = useSegments();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const inLoginPage = segments[0] === "login";

  if (!user && !inLoginPage) {
    return <Redirect href="/login" />;
  }

  if (user && inLoginPage) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="transaction/add"
        options={{ presentation: "modal" }}
      />
      <Stack.Screen
        name="transaction/[id]"
        options={{ presentation: "modal" }}
      />
    </Stack>
  );
}

export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <PersistentUserProvider>
        <RootLayoutNav />
      </PersistentUserProvider>
    </QueryClientProvider>
  );
}