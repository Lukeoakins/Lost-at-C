import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

import { Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useCard } from "../../contexts/CardsContexts";

const markerImages = {
  arts_centre: require("../../../assets/markers/art_centre.png"),
  library: require("../../../assets/markers/library.png"),
  museum: require("../../../assets/markers/museum.png"),
  park: require("../../../assets/markers/park.png"),
  zoo: require("../../../assets/markers/zoo.png"),
  playground: require("../../../assets/markers/playground.png")
};

const PLACES_URL = "https://lost-at-c.onrender.com/places";

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

const { cards } = useCard();
const router = useRouter();
const [selectedPlace, setSelectedPlace] = useState(null);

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

  const selectedActivities = selectedPlace
    ? [
        ...new Map(
          cards
            .filter(
              (activity) =>
                String(activity.place_id) === String(selectedPlace.place_id)
            )
            .map((activity) => [String(activity.activity_id), activity])
        ).values(),
      ]
    : [];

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
        onPress={() => setSelectedPlace(null)}
      >
        {placesWithCoordinates.map((place) => {
          const imageSource = markerImages[place.place_type];

          return (
            <Marker
              key={place.place_id}
              coordinate={{
                latitude: Number(place.latitude),
                longitude: Number(place.longitude),
              }}
              onPress={() => setSelectedPlace(place)}
              stopPropagation
            >
              {imageSource ? (
                <Image
                  source={imageSource}
                  style={styles.markerImage}
                  resizeMode="contain"
                />
              ) : null}
            </Marker>
          );
        })}
      </MapView>

{selectedPlace && (
  <View style={styles.placeCard}>
    <Pressable
      accessibilityRole="button"
      onPress={() => setSelectedPlace(null)}
      style={styles.closeButton}
    >
      <Text style={styles.closeButtonText}>Close ✕</Text>
    </Pressable>

    <Text style={styles.placeTitle}>{selectedPlace.name}</Text>

    <Text style={styles.activityCount}>
      {cards.length === 0
        ? "Loading activities…"
        : `${selectedActivities.length} ${
            selectedActivities.length === 1 ? "activity" : "activities"
          } available`}
    </Text>

    <ScrollView style={styles.activityList}>
      {cards.length === 0 ? (
        <Text>Activities are loading.</Text>
      ) : selectedActivities.length === 0 ? (
        <Text>No activities listed for this place.</Text>
      ) : (
        selectedActivities.map((activity) => (
          <Pressable
            key={activity.activity_id}
            accessibilityRole="button"
            onPress={() =>
              router.push({
                pathname: "/EventPage",
                params: {
                  activity_id: String(activity.activity_id),
                },
              })
            }
            style={styles.activityLink}
          >
            <Text style={styles.activityLinkText}>
              {activity.activity_name}
            </Text>
          </Pressable>
        ))
      )}
    </ScrollView>
  </View>
)}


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

markerImage: {
  width: 40,
  height: 56,
},
placeCard: {
  position: "absolute",
  left: 16,
  right: 16,
  bottom: 20,
  maxHeight: 260,
  padding: 16,
  borderRadius: 14,
  backgroundColor: "white",
  elevation: 6,
  zIndex: 1,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.2,
  shadowRadius: 6,
},
closeButton: {
  alignSelf: "flex-end",
  padding: 6,
},
closeButtonText: {
  color: "#194988",
},
placeTitle: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#194988",
},
activityCount: {
  marginTop: 4,
  marginBottom: 8,
  color: "#194988",
},
activityList: {
  maxHeight: 150,
},
activityLink: {
  paddingVertical: 10,
},
activityLinkText: {
  color: "#194988",
  textDecorationLine: "underline",
},
});