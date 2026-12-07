import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

const places = [
  {
    id: "paddington",
    title: "Paddington Library",
    description: "Story and Colour Sessions",
    coordinate: { latitude: 51.5154, longitude: -0.1755 },
  },
  {
    id: "pimlico",
    title: "Pimlico Library",
    description: "Sensory Stay and Play",
    coordinate: { latitude: 51.4892, longitude: -0.1337 },
  },
];

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore nearby activities</Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 51.505,
          longitude: -0.15,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      >
        {places.map((place) => (
          <Marker
            key={place.id}
            coordinate={place.coordinate}
            title={place.title}
            description={place.description}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 20,
    fontWeight: "600",
  },
  map: {
    flex: 1,
  },
});