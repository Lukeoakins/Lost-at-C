import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  Pressable
} from "react-native";
import { useRouter } from "expo-router";

import MapFilterButtons from "../../components/MapFilterButtons";
import PlacesMap from "../../components/PlacesMap";
import { useCard } from "../../contexts/CardsContexts";
import {
  filterPlaces,
  PLACE_FILTERS,
} from "../../lib/placeFilters";
import { colors } from "@/styles/global";
import { Ionicons } from "@expo/vector-icons";

const PLACES_URL = `${process.env.EXPO_PUBLIC_API_URL}/places`;

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loadingPlaces, setLoadingPlaces] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [welcomeDismissed, setWelcomeDismissed] = useState(false);

  const { cards } = useCard();
  const router = useRouter();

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
        setLoadingPlaces(false);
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

  const visiblePlaces = filterPlaces(
    placesWithCoordinates,
    activeFilter
  );

  const selectedActivities = selectedPlace
    ? [
        ...new Map(
          cards
            .filter(
              (activity) =>
                String(activity.place_id) ===
                String(selectedPlace.place_id)
            )
            .map((activity) => [
              String(activity.activity_id),
              activity,
            ])
        ).values(),
      ]
    : [];

  function handleFilterSelect(nextFilter) {
    setActiveFilter(nextFilter);
    setSelectedPlace(null);
  }

  function handleActivityPress(activity) {
    router.push({
      pathname: "/EventPage",
      params: {
        activity_id: String(activity.activity_id),
      },
    });
  }

     return (
    <View style={styles.container}>
      {loadingPlaces && (
        <View style={styles.status}>
          <ActivityIndicator />
          <Text>Loading places…</Text>
        </View>
      )}

      {!loadingPlaces && error !== "" && (
        <Text style={styles.statusText}>{error}</Text>
      )}

      {!loadingPlaces && error === "" && visiblePlaces.length === 0 && (
        <Text style={styles.statusText}>
          {activeFilter
            ? "No places match this filter."
            : "No places with coordinates were returned."}
        </Text>
      )}

      <View style={{ flex: 1 }}>
        <PlacesMap
          places={visiblePlaces}
          selectedPlace={selectedPlace}
          selectedActivities={selectedActivities}
          activitiesLoading={cards.length === 0}
          onPlaceSelect={setSelectedPlace}
          onClose={() => setSelectedPlace(null)}
          onActivityPress={handleActivityPress}
        />

        <MapFilterButtons
          options={PLACE_FILTERS}
          activeFilter={activeFilter}
          onSelect={handleFilterSelect}
        />

       {!selectedPlace && !welcomeDismissed && (
  <View style={styles.welcomeCard}>
    <Pressable
      style={styles.closeButton}
      onPress={() => setWelcomeDismissed(true)}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Dismiss welcome message"
    >
      <Ionicons name="close" size={22} color={colors.text} />
    </Pressable>

    <Text style={styles.welcomeTitle}>Welcome to WonderTrail!</Text>
    <Text style={styles.welcomeText}>
      Click on pins to find SEND friendly activities, events and
      locations for you and your children. Use the filters at the top
      to narrow down your search!
    </Text>
  </View>
)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
  paddingHorizontal: 16,
  paddingTop: 8,
  paddingBottom: 12,
  fontSize: 28,
  fontFamily: "Nunito_700Bold",
  color: colors.primary,
},
  status: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    gap: 8,
  },
  statusText: {
    padding: 8,
    textAlign: "center",
  },
    welcomeCard: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    padding: 16,
    borderRadius: 24,
    backgroundColor: colors.card,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  welcomeTitle: {
    fontSize: 18,
    color: colors.text,
    fontFamily: "LilitaOne_400Regular",
    marginBottom: 6,
  },
  welcomeText: {
    fontSize: 14,
    color: colors.text,
    fontFamily: "Nunito_600SemiBold",
  },
  closeButton: {
  position: "absolute",
  top: 10,
  right: 10,
  zIndex: 1,
},
});
