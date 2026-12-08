import { StyleSheet } from "react-native";

export const colors = {
  background: '#C1DDFF',
  text: '#194988',
  logo: '#FFAD14',
  card: '#DCF2FF',
  primary: '#5b4de0', // estimate: heading purple, not in your list
  white: '#ffffff',   // estimate: chat bubble
  logoShadow: '#8a4b00', // estimate: logo drop shadow
  tabBar: '#e3e8f3',  // estimate: bottom tab bar
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.primary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  cardTitle: {
    fontSize: 18,
    color: colors.text,
    marginBottom: 4,
  },
  cardText: {
    fontSize: 15,
    color: colors.text,
  },
});