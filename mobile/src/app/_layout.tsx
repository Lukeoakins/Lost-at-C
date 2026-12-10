
import { useFonts, LilitaOne_400Regular } from '@expo-google-fonts/lilita-one';
import { Nunito_600SemiBold, Nunito_700Bold } from '@expo-google-fonts/nunito';
import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContexts";
import { CardProvider } from '../contexts/CardsContexts'
import { FavouritesProvider } from '../contexts/FavouritesContext'
import Header from "../components/header/index";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ LilitaOne_400Regular, Nunito_600SemiBold, Nunito_700Bold });
if (!fontsLoaded) return null;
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
