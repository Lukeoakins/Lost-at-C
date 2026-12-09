import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/styles/global";

const markerImages = {
  arts_centre: require("../../../assets/markers/art_centre.png"),
  library: require("../../../assets/markers/library.png"),
  museum: require("../../../assets/markers/museum.png"),
  park: require("../../../assets/markers/park.png"),
  zoo: require("../../../assets/markers/zoo.png"),
  playground: require("../../../assets/markers/playground.png"),
};

export default function PlacesMap({
  places,
  selectedPlace,
  selectedActivities,
  activitiesLoading,
  onPlaceSelect,
  onClose,
  onActivityPress,
}) {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 51.515,
          longitude: -0.15,
          latitudeDelta: 0.09,
          longitudeDelta: 0.09,
        }}
        onPress={onClose}
      >
        {places.map((place) => {
          const imageSource = markerImages[place.place_type];

          return (
            <Marker
              key={place.place_id}
              coordinate={{
                latitude: Number(place.latitude),
                longitude: Number(place.longitude),
              }}
              onPress={() => onPlaceSelect(place)}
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
            accessibilityLabel="Close"
            onPress={onClose}
            hitSlop={10}
            style={styles.closeButton}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>

          <Text style={styles.placeTitle}>{selectedPlace.name}</Text>

          <Text style={styles.activityCount}>
            {activitiesLoading
              ? "Loading activities…"
              : `${selectedActivities.length} ${
                  selectedActivities.length === 1 ? "activity" : "activities"
                } available`}
          </Text>

          <ScrollView style={styles.activityList}>
            {activitiesLoading ? (
              <Text style={styles.bodyText}>Activities are loading.</Text>
            ) : selectedActivities.length === 0 ? (
              <Text style={styles.bodyText}>
                No activities listed for this place.
              </Text>
            ) : (
              selectedActivities.map((activity) => (
                <Pressable
                  key={activity.activity_id}
                  accessibilityRole="button"
                  onPress={() => onActivityPress(activity)}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  markerImage: {
    width: 40,
    height: 56,
  },
  placeCard: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    maxHeight: 260,
    padding: 16,
    borderRadius: 24,
    backgroundColor: colors.card,
    elevation: 6,
    zIndex: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 2,
  },
  placeTitle: {
    fontSize: 20,
    fontFamily: "Nunito_600SemiBold",
    color: colors.text,
    paddingRight: 32,
  },
  activityCount: {
    marginTop: 4,
    marginBottom: 8,
    fontSize: 14,
    fontFamily: "Nunito_600SemiBold",
    color: colors.text,
  },
  bodyText: {
    fontSize: 15,
    fontFamily: "Nunito_600SemiBold",
    color: colors.text,
  },
  activityList: {
    maxHeight: 150,
  },
  activityLink: {
    paddingVertical: 10,
  },
  activityLinkText: {
    fontSize: 15,
    fontFamily: "Nunito_600SemiBold",
    color: colors.text,
    textDecorationLine: "underline",
  },
});