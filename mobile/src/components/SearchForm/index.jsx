
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';

export default function SearchForm({
  searchString,
  setSearchString,
  handleSearch
}) {
  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        onChangeText={setSearchString}
        value={searchString}
        placeholder="Search for activities"
        placeholderTextColor="#8999A8"
        onSubmitEditing={handleSearch}
        returnKeyType="search"
      />

      <Pressable
        onPress={handleSearch}
        style={({ pressed }) => [
          styles.button,
          pressed && { opacity: 0.6 },
        ]}
      >
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 12,
    marginBottom: 24,
  },
  input: {
    height: 52,
    backgroundColor: '#F2F8FF',
    borderRadius: 26,
    paddingHorizontal: 18,
    fontSize: 17,
    fontFamily: 'Nunito_600SemiBold',
    color: '#194988',
  },
  button: {
    backgroundColor: '#8FD0FA',
    borderRadius: 26,
    paddingVertical: 13,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 20,
    fontFamily: 'Nunito_700Bold',
    color: '#194988',
  },
});
