import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { globalStyles, colors } from "@/styles/global";
import { askChatbot } from "@/services/chatbot";
import EventCards from "@/components/EventCards";
import { setSelectedActivity } from "@/lib/selectedActivity";

// Adapts a database row to the shape EventCards expects
const toCardEvent = (a) => ({
  activity_id: a.activity_id,
  activity_name: a.name,
  age_min: a.age_min ?? 0,
  age_max: a.age_max ?? 18,
  price: a.price ?? 0,
  rating: a.rating,
});

export default function ChatScreen() {
  const [input, setInput] = useState("");
  const [sent, setSent] = useState("");
  const [answer, setAnswer] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const saveEvent = (activity) => {
    // your save logic here
  };

  const submit = async () => {
    const question = input.trim();
    if (!question || loading) return;

    setSent(question);
    setInput("");
    setAnswer("");
    setEvents([]);
    setError("");
    setLoading(true);

    try {
      const { text, events } = await askChatbot(question);
      setAnswer(text);
      setEvents(events);
    } catch (err) {
      console.log(err);
      setError("Sorry, something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={globalStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={globalStyles.content}>
        
        <Text style={[globalStyles.title, styles.heading]}>
          Ask TrailGuide for help!
        </Text>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Ask about activities..."
            onSubmitEditing={submit}
            returnKeyType="send"
          />
          <Pressable onPress={submit} disabled={loading}>
            <Ionicons name="send" size={28} color={colors.primary} />
          </Pressable>
        </View>

        {sent ? (
          <View style={styles.userBubble}>
            <Text style={styles.userText}>{sent}</Text>
          </View>
        ) : null}

        {loading && (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={styles.gap}
          />
        )}

        {answer ? (
          <View style={[globalStyles.card, styles.gap]}>
            <Text style={globalStyles.cardText}>{answer}</Text>
          </View>
        ) : null}

        {events.map((activity) => (
          <View
            key={activity.activity_id}
            style={styles.gap}
            onTouchStart={() => setSelectedActivity(activity)}
          >
            <EventCards
              event={toCardEvent(activity)}
              saveEvent={() => saveEvent(activity)}
            />
          </View>
        ))}

        {error ? (
          <Text style={[globalStyles.cardText, styles.gap]}>{error}</Text>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
  },
  logo: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.logo,
    textShadowColor: colors.logoShadow,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  heading: { marginTop: 48, marginBottom: 16 },
  userBubble: { backgroundColor: colors.white, borderRadius: 16, padding: 12 },
  userText: { fontSize: 18, color: colors.text },
  gap: { marginTop: 20 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  input: {
  flex: 1,
  backgroundColor: colors.white,
  borderRadius: 16,
  paddingHorizontal: 14,
  paddingVertical: 10,
  fontSize: 16,
  color: colors.text,
  fontFamily: "Nunito_600SemiBold",
},
  userText: { fontSize: 18, color: colors.text, fontFamily: "Nunito_600SemiBold" },
  answerText: {
  fontSize: 16,
  color: colors.text,
  fontFamily: "Nunito_600SemiBold",
},
});
