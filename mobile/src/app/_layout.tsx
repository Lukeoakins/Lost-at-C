import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContexts";
import Header from "../components/header/index";
import { colors } from "@/constants/appTheme";
export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack 
      screenOptions={{
        header: () => <Header />,
        contentStyle: {backgroundColor: colors.background}
        }} />
    </AuthProvider>
  );
}