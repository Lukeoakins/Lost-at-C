import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

export default function MapFilterButtons({
  options,
  activeFilter,
  onSelect,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {options.map((filter) => {
        const isActive = activeFilter === filter.key;

        return (
          <Pressable
            key={filter.key}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            onPress={() => onSelect(isActive ? null : filter.key)}
            style={[
              styles.button,
              isActive && styles.activeButton,
            ]}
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  button: {
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: "#F0F7FF",
  },
  activeButton: {
    backgroundColor: "#194988",
  },
  buttonText: {
    color: "#194988",
  },
  activeButtonText: {
    color: "white",
  },
});