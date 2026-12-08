import { View, Text, StyleSheet, Image } from 'react-native'
import { Link } from 'expo-router';
import SaveBtn from '../SaveBtn';
import { useAuth } from '../../contexts/AuthContexts';

export default function EventCards({event, saveEvent}) {
 const { user } = useAuth();
 const userId = 1
  return (
    <Link href={{pathname:'/EventPage',
                  params: {activity_id: event.activity_id}
                }}>
      <View style={styles.card}>
        <View style={styles.sideText}>
          <Text style={styles.title}>{event.activity_name}</Text>
          <SaveBtn
            activityId={event.activity_id}
          />
          <Text style={styles.text}>Age: {event.age_min} - {event.age_max}</Text>
          <Text style={styles.text}>
            {Number(event.price) === 0 ? 'Free' : `Price: £${event.price}`}
          </Text>
          <Text style={styles.text}>SEND Rating: {event.rating ?? 'No rating available'}</Text>
        </View>
        <Image source={require('../../../assets/Kids Drawing and Painting Weekend Class at Sunny Art Centre.png')} style={styles.sideImage} />
      </View>
    </Link>
    )
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#D0FBFF',
    flexDirection: 'row', 
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    width: '95%',
    borderLeftWidth: 4,
  },
    sideImage: {
    width: 100,
    height: 100,
    marginRight: 10,
    borderRadius: 5,
  },
  sideText: {
    flex: 1
  },
  label: {
    fontSize: 14,
    color: '#a0a0b0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#194988',
    marginTop: 4,
  },
  text: {
    fontSize: 14,
    color: '#194988',
    marginTop: 2,
  },
});