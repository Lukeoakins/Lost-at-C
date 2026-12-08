
import { StyleSheet } from "react-native";

export const colors = {
    primary: "#FFAD14",
    background: "#C1DDFF"
}

export const globalStyles = StyleSheet.create({
    header: {
        backgroundColor: colors.primary,
        paddingBottom: 12,
        alignItems: "center",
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
    }
});