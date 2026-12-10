import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function MapFilterButtons({ options, activeFilter, onSelect }) {
  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <View style={styles.row} pointerEvents="box-none">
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
              {filter.icon ? (
                <Image
                  source={filter.icon}
                  style={styles.icon}
                  resizeMode="contain"
                />
              ) : null}
              <Text
                numberOfLines={2}
                style={[styles.buttonText, isActive && styles.activeButtonText]}
              >
                {filter.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 10,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  button: {
  width: "32%",
  minHeight: 44,
  marginBottom: 6,
  paddingHorizontal: 8,
  paddingVertical: 6,
  borderRadius: 14,
  backgroundColor: "#F0F7FF",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "flex-start",
  gap: 6,
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
  elevation: 4,
},
buttonText: {
  color: "#194988",
  fontSize: 11,
  flexShrink: 1,
  fontFamily: "Nunito_600SemiBold",
},
icon: { width: 20, height: 20 },

  activeButton: {
    backgroundColor: "#194988",
    borderWidth: 1,
    borderColor: "#12366B",
  },
 activeButtonText: { color: "#FFFFFF", fontFamily: "Nunito_700Bold" },
});
