import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

const markerImages = {
  arts_centre: require("../../../assets/markers/art_centre.png"),
  library: require("../../../assets/markers/library.png"),
  museum: require("../../../assets/markers/museum.png"),
  park: require("../../../assets/markers/park.png"),
  zoo: require("../../../assets/markers/zoo.png"),
};

const PLACES_URL = "https://lost-at-c.onrender.com/places";

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlaces() {
      try {
        const response = await fetch(PLACES_URL);

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setPlaces(data.places ?? []);
      } catch (err) {
        console.error("Could not load places:", err);
        setError("Could not load places. Check the API connection.");
      } finally {
        setLoading(false);
      }
    }

    loadPlaces();
  }, []);

  const placesWithCoordinates = places.filter(
    (place) =>
      place.latitude != null &&
      place.longitude != null &&
      Number.isFinite(Number(place.latitude)) &&
      Number.isFinite(Number(place.longitude))
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Places</Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 51.515,
          longitude: -0.15,
          latitudeDelta: 0.09,
          longitudeDelta: 0.09,
        }}
      >
        {placesWithCoordinates.map((place) => (
<Marker
  key={place.place_id}
  coordinate={{
    latitude: Number(place.latitude),
    longitude: Number(place.longitude),
  }}
  title={place.name}
  description={place.address}
>
  <Image
    source={markerImages[place.place_type]}
    style={{ width: 40, height: 56 }}
    resizeMode="contain"
  />
</Marker>
        ))}
      </MapView>

      {loading && (
        <View style={styles.message}>
          <ActivityIndicator />
          <Text>Loading places…</Text>
        </View>
      )}

      {!loading && error !== "" && (
        <Text style={styles.message}>{error}</Text>
      )}

      {!loading && !error && placesWithCoordinates.length === 0 && (
        <Text style={styles.message}>
          No places with coordinates were returned.
        </Text>
      )}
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
  message: {
    padding: 12,
    textAlign: "center",
  },
});