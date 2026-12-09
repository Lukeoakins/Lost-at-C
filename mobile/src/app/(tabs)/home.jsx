import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import MapFilterButtons from "../../components/MapFilterButtons";
import PlacesMap from "../../components/PlacesMap";
import { useCard } from "../../contexts/CardsContexts";
import {
  filterPlaces,
  PLACE_FILTERS,
} from "../../lib/placeFilters";

const PLACES_URL = `${process.env.EXPO_PUBLIC_API_URL}/places`;

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loadingPlaces, setLoadingPlaces] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);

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
      <Text style={styles.title}>Places</Text>
      <Text>to go<Link href={'/Login'}>login</Link></Text>

      <MapFilterButtons
        options={PLACE_FILTERS}
        activeFilter={activeFilter}
        onSelect={handleFilterSelect}
      />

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

      <PlacesMap
        places={visiblePlaces}
        selectedPlace={selectedPlace}
        selectedActivities={selectedActivities}
        activitiesLoading={cards.length === 0}
        onPlaceSelect={setSelectedPlace}
        onClose={() => setSelectedPlace(null)}
        onActivityPress={handleActivityPress}
      />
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
});
