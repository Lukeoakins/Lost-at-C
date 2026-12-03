import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContexts";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthProvider>
  );
}