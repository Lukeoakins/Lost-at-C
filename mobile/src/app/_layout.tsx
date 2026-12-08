
import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContexts";
import { CardProvider } from '../contexts/CardsContexts'
import { FavouritesProvider } from '../contexts/FavouritesContext'
import Header from "../components/header/index";

export default function RootLayout() {
  return (
      <AuthProvider>
        <FavouritesProvider>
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
          </FavouritesProvider>
        </AuthProvider>
  );
}
