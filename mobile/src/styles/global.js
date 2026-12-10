import { StyleSheet } from "react-native";

export const colors = {
  background: '#C1DDFF',
  text: '#194988',
  logo: '#FFAD14',
  card: '#DCF2FF',
  primary: '#5b4de0', 
  white: '#ffffff',   
  logoShadow: '#8a4b00',
  tabBar: '#e3e8f3', 
  header: '#242444',
surface: '#DCF2FF',
textSecondary: '#a0a0b0',
alert: '#ff5252', 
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
    fontFamily: "Nunito_700Bold",
    color: colors.primary,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.primary,
  },
  sectionTitle: {
  fontSize: 18,
  fontWeight: '600',
  color: colors.textSecondary,
  marginTop: 30,
  marginBottom: 16,
},
empty: {
  color: colors.textSecondary,
  fontSize: 14,
},
header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},
logo: {
  fontSize: 40,
  lineHeight: 52,
  textAlign: 'center',
  fontFamily: 'LilitaOne_400Regular',
  color: colors.logo,
  textShadowColor: colors.logoShadow,
  textShadowOffset: { width: 2, height: 2 },
  textShadowRadius: 1,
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
     fontFamily: "Nunito_600SemiBold",
    color: colors.text,
  },
});

/*import { StyleSheet } from "react-native";

export const colors = {
    background: '#C1DDFF',
    header: '#242444',
    surface: '#DCF2FF',
    primary: '#4fc3f7',
    text: '#ffffff',
    textSecondary: '#a0a0b0',
    alert: '#ff5252',
}

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: 30,
    marginBottom: 16,
  },
  empty: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

})
*/


