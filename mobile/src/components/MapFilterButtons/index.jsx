import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function MapFilterButtons({
  options,
  activeFilter,
  onSelect,
}) {
  return (
        <View style={styles.row}>
        {options.map((filter) => {
            const isActive = activeFilter === filter.key;

            return (
            <Pressable
                key={filter.key}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                onPress={() => onSelect(isActive ? null : filter.key)}
                style={[styles.button, isActive && styles.activeButton]}
            >
                <Text
                style={[
                    styles.buttonText,
                    isActive && styles.activeButtonText,
                ]}
                >
                {filter.label}
                </Text>
            </Pressable>
            );
        })}
        </View>
  );
}

const styles = StyleSheet.create({
row: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 10,
  paddingBottom: 6,
},
button: {
  width: "48%",
  minHeight: 40,
  marginBottom: 6,
  paddingHorizontal: 8,
  paddingVertical: 6,
  borderRadius: 14,
  backgroundColor: "#F0F7FF",
  justifyContent: "center",
},
buttonText: {
  color: "#194988",
  fontSize: 12,
},
activeButton: {
  backgroundColor: "#194988",
  borderWidth: 1,
  borderColor: "#12366B",
},
activeButtonText: {
  color: "#FFFFFF",
  fontWeight: "600",
},
});