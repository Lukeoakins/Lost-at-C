import { View, TextInput, StyleSheet, Button} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function SearchForm ({ handleSearch}) {
    const [inputValue, setInputValue] = useState("")
    const router = useRouter()

    function handleSubmit() {
        router.push({
            pathname: "/Results",
            params: { searchString: inputValue }
        });

        setInputValue("");
    }

    return (
        <View>
            <TextInput
                style={styles.input}
                onChangeText={setInputValue}
                value={inputValue}
                placeholder="Search for activities"
            />
            <Button
                title="Submit"
                onPress={handleSubmit}
            />
        </View>

    )
}


const styles = StyleSheet.create({
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
    },
})