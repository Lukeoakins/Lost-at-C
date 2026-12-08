import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { globalStyles } from "../../constants/appTheme";

export default function Header() {
  return (
    <SafeAreaView edges={["top"]} style={globalStyles.header}>
      <Text style={globalStyles.headerTitle}>Wondertrail</Text>

    </SafeAreaView>
  );
}