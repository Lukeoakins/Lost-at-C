
import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContexts";
import Header from "../components/header/index";

export default function RootLayout() {
  return (
      <AuthProvider>
          <Stack
            screenOptions={{
              header: () => <Header />,
            }}
          >
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />

            <Stack.Screen
              name="(tabs)"
              options={{
                headerShown: false,
              }}
            />
          </Stack>
        </AuthProvider>
  );
}
