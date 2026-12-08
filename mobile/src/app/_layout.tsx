
import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContexts";
import { CardProvider } from '../contexts/CardsContexts'
import Header from "../components/header/index";
import { colors } from "@/constants/appTheme";

export default function RootLayout() {
  return (
      <AuthProvider>
        <CardProvider>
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
          </CardProvider>
        </AuthProvider>
  );
}
