import { View, Text, StyleSheet } from 'react-native'

export default function EventCards({event}) {
 
  return (
    // <View style={[styles.card, { borderLeftColor: color }]}>
        <View style={styles.card}>
          {/* <Image source={require(../../assets/)} style={styles.sideImage} /> */}
          <Text style={styles.title}>{event.activity_name}</Text>
          <Text>Age: {event.age_min} - {event.age_max}</Text>
          <Text style={styles.goal}>
              {Number(event.price) === 0 ? 'Free' : `Price: £${event.price}`}
          </Text>
          <Text style={styles.goal}>SEND Rating: {event.rating ?? 'No rating available'}</Text>
        </View>
    // </View>
    )
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#D0FBFF',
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
  label: {
    fontSize: 14,
    color: '#a0a0b0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#194988',
    marginTop: 4,
  },
  goal: {
    fontSize: 14,
    color: '#194988',
    marginTop: 2,
  },
});