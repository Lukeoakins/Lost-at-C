import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import SaveBtn from "../SaveBtn";
import { useAuth } from "../../contexts/AuthContexts";
import { getActivityImage } from "@/lib/activityImages";

export default function EventCards({ event }) {
  const { user } = useAuth();
  const userId = 1;

  const ages =
    event.age_min != null && event.age_max != null
      ? `Ages ${event.age_min} – ${event.age_max}`
      : "All ages";

  const price =
    event.price == null
      ? "Price not listed"
      : Number(event.price) === 0
        ? "Free"
        : `£${Number(event.price).toFixed(2)}`;

  const image = getActivityImage(event.activity_id);
  return (
    <Link
      href={{
        pathname: "/EventPage",
        params: { activity_id: event.activity_id },
      }}
      asChild
    >
      <Pressable style={styles.card}>
        <View style={styles.sideText}>
          <Text style={styles.title}>{event.activity_name}</Text>
          <SaveBtn activityId={event.activity_id} />
          <Text style={styles.text}>{ages}</Text>
          <Text style={styles.text}>{price}</Text>
          <Text style={styles.text}>
            SEND Rating:{" "}
            {event.rating != null ? `${event.rating}/5` : "No rating available"}
          </Text>
        </View>

        <View style={styles.imageWrap}>
          {image ? (
            <Image source={image} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={[styles.image, { backgroundColor: "#BFE6F5" }]} />
          )}
          <LinearGradient
            colors={["#D9FBFF", "rgba(217,251,255,0)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.fade}
          />
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#D9FBFF",
    flexDirection: "row",
    borderRadius: 28,
    overflow: "hidden",
    width: "100%",
    minHeight: 150,
  },
  sideText: {
    flex: 1,
    paddingVertical: 16,
    paddingLeft: 20,
    paddingRight: 130,
  },
  title: {
    fontSize: 20,
    color: "#194988",
    marginBottom: 6,
    fontFamily: "LilitaOne_400Regular",
  },
  text: {
    fontSize: 14,
    color: "#194988",
    marginTop: 2,
    fontFamily: "Nunito_700Bold",
  },
  imageWrap: { position: "absolute", right: 0, top: 0, bottom: 0, width: 140 },
  image: { width: "100%", height: "100%" },
  fade: { position: "absolute", left: 0, top: 0, bottom: 0, width: 60 },
});
