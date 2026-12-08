import { View, TextInput, StyleSheet, Button} from "react-native";

export default function SearchForm ({ searchString, setSearchString, handleSearch}) {

    return (
        <View>
            <TextInput
                style={styles.input}
                onChangeText={setSearchString}
                value={searchString}
                placeholder="Search for activities"
            />
            <Button
                title="Submit"
                onPress={handleSearch}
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