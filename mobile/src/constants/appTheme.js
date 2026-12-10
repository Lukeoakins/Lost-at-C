
import { StyleSheet } from "react-native";

export const colors = {
    Background: `#a0a0b0`,
    primary: `#f9f9e9`
}

export const globalStyles = StyleSheet.create({
    header: {
        backgroundColor: colors.primary,
        paddingBottom: 20,
        alignItems: "center",
        paddingTop: 10
    },
    headerTitle: {
        fontSize: 28,
        color: colors.white,
        fontFamily: "LilitaOne_400Regular",
    },
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    input: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    },
    button: {
    width: "100%",
    maxWidth: 100,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    },
    logoutButton: {
    width: "100%",
    maxWidth: "80%",
    backgroundColor: "red",
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    },
    title: {
        fontSize: 25,
        fontFamily: `Nunito_700Bold`,
        color: `#194988`,
        },
    text: {
        fontSize: 15,
        fontFamily: `Nunito_600SemiBold`,
        color: `#194988`,
    },
    logText: {
        fontSize: 30,
        fontFamily: `Nunito_600SemiBold`,
        color: `#194988`,
        textAlign: "center"
    },
});