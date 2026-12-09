import { Linking, Pressable, StyleSheet, Text } from 'react-native';

export default function OpenInGoogleMaps({ latitude, longitude }) {
  const lat = Number(latitude);
  const lng = Number(longitude);

  const hasCoordinates =
    latitude != null &&
    longitude != null &&
    Number.isFinite(lat) &&
    Number.isFinite(lng);

  if (!hasCoordinates) {
    return null;
  }

  const openGoogleMaps = async () => {
    const destination = `${lat},${lng}`;
    const url =
      `https://www.google.com/maps/dir/?api=1` +
      `&destination=${encodeURIComponent(destination)}`;

    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Could not open Google Maps:', error);
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Open directions in Google Maps"
      onPress={openGoogleMaps}
      style={styles.button}
    >
      <Text style={styles.buttonText}>Open in Google Maps</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
    alignItems: 'center',
    backgroundColor: '#194988',
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 24,
    padding: 14,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});