import { Text, View, SectionList, StyleSheet, Image} from 'react-native';
import { Link } from 'expo-router';
import { colors } from '../../styles/global'; 
import { globalStyles } from '../../styles/global';

export default function CategorisedList() {

  return (
    <View style={styles.list}>
      <Text style={styles.sectionTitle}>SEND Accessibility</Text>
      <Link href='/quietspacePage' style={styles.container}>
          <Image
            source={require('../../../assets/quiet-spaces.png')}
            style={styles.sideImage}
          />
          <Text style={styles.sideText}>Quiet Space</Text>
      </Link>
        <Link href='/sensoryenvPage' style={styles.container}>
          <Image
            source={require('../../../assets/low-sensory.png')}
            style={styles.sideImage}
          />
          <Text>
            Sensory Environment
          </Text>
        </Link>
        <Link href='/physAccessPage' style={styles.container}>
          <Image
            source={require('../../../assets/step-free.png')}
            style={styles.sideImage}
          />
          Physical Accessibility
        </Link>
        <Link href='/stfTrain&AwarePage' style={styles.container}>
          <Image
            source={require('../../../assets/trained-staff.png')}
            style={styles.sideImage}
          />
          Staff Training & SEND Awareness
        </Link>
        <Link href='/communicate&learnSuppPage' style={styles.container}>
          <Image
            source={require('../../../assets/communication.png')}
            style={styles.sideImage}
          />
          Communication & Learning Support
        </Link>
        <Link href='/groupSet&SupPage' style={styles.container}>
          <Image
            source={require('../../../assets/small-group.png')}
            style={styles.sideImage}
          />
          Group Setting & Supervision
        </Link>
    </View>
  );
}


const styles = StyleSheet.create({
  list: {
    gap: 20
  },
  container: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#194988',
    marginBottom: 16,
  },
    sideImage: {
    width: 25,
    height: 25,
    borderRadius: 5,
  },
  sideText: {
    flex: 1,
    fontSize: 14,
    color: '#c41b3c',
  },
});