
import { Text, View, StyleSheet, Image } from 'react-native';
import { Link } from 'expo-router';
import { colors } from '../../styles/global';

export default function CategorisedList() {
  return (
    <View style={styles.list}>
      <Text style={styles.sectionTitle}>SEND Accessibility</Text>

      <Link href='/quietspacePage' style={styles.container}>
        <Image
          source={require('../../../assets/quiet-spaces.png')}
          style={styles.sideImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.sideText}>Quiet Space</Text>
        </View>
      </Link>

      <Link href='/sensoryenvPage' style={styles.container}>
        <Image
          source={require('../../../assets/low-sensory.png')}
          style={styles.sideImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.sideText}>Sensory Environment</Text>
        </View>
      </Link>

      <Link href='/physAccessPage' style={styles.container}>
        <Image
          source={require('../../../assets/step-free.png')}
          style={styles.sideImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.sideText}>Physical Accessibility</Text>
        </View>
      </Link>

      <Link href='/stfTrain&AwarePage' style={styles.container}>
        <Image
          source={require('../../../assets/trained-staff.png')}
          style={styles.sideImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.sideText}>Staff Training & SEND Awareness</Text>
        </View>
      </Link>

      <Link href='/communicate&learnSuppPage' style={styles.container}>
        <Image
          source={require('../../../assets/communication.png')}
          style={styles.sideImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.sideText}>Communication & Learning Support</Text>
        </View>
      </Link>

      <Link href='/groupSet&SupPage' style={styles.container}>
        <Image
          source={require('../../../assets/small-group.png')}
          style={styles.sideImage}
        />
        <View style={styles.textContainer}>
          <Text style={styles.sideText}>Group Setting & Supervision</Text>
        </View>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  container: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 62,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#194988',
    marginBottom: 6,
  },
  sideImage: {
    width: 34,
    height: 34,
    borderRadius: 8,
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 4,
    transform: [{ translateY: -3 }],
  },
  sideText: {
    fontSize: 16,
    color: '#194988',
    fontFamily: 'Nunito_600SemiBold',
    includeFontPadding: false,
    lineHeight: 22,
  },
});