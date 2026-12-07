import { View, Text, StyleSheet, Image } from 'react-native'
import { useState, useEffect } from 'react'
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function EventView({ activity_id }) {

  const [event, setEvent] = useState({activity_listing: {}})

  useEffect(() => {
    async function displayEvent() {
      const response = await fetch(`https://lost-at-c.onrender.com/activities/${activity_id}`)
      const rawData = await response.json()
      // console.log(rawData)
      setEvent(rawData.activity)
    }
    displayEvent()
    // console.log(displayEvent())
  }, [activity_id])

  //this creates an array of the accesibiliy features taht is fetced from the database and given a label that will be rendered on the page 
  const accessibilityFeatures = [
  { key: 'is_small_group', label: 'Small group' },
  { key: 'has_trained_staff', label: 'Trained staff' },
  { key: 'has_step_free_access', label: 'Step-free access' },
  { key: 'has_quiet_environment', label: 'Quiet environment' },
  { key: 'has_communication_support', label: 'Communication support' },
  { key: 'has_low_sensory_environment', label: 'Low sensory environment' }
]

  
 //need a favorite function
  return (
    <View style={styles.page}>
        <View>
          <Text style={styles.title}>{event.activity_name}</Text>
          <Text>SEND Rating: {event.rating ?? 'No rating available'}</Text>
          <Image source={require('../../../assets/Kids Drawing and Painting Weekend Class at Sunny Art Centre.png')} style={styles.image} />
          {/* Image and inline a start of the send rating with ethe name of the name of event/activity */}
          <Text style={styles.subtitle}>About</Text>
          <Text style={styles.text}>{event.description}</Text>
          <Text style={styles.text}>
            Age: {event.age_min} - {event.age_max}
          </Text>
          <Text>
            {accessibilityFeatures
              .filter(feature => event.activity_listing[feature.key] === true)
              .map(feature => (
                <Text style={styles.list} key={feature.key}>
                  <Ionicons
                    name='checkmark-circle'
                    style={styles.tick}
                  />
                   {feature.label}
                </Text>
              ))}
          </Text>
          {/* list of all the accessibility function available with a tick in line */}
          <Text style={styles.text}>
            <Ionicons
              name='location'
              style={styles.icon}
            />
            Address: {event.address} , {event.postcode}
          </Text>
          <Text style={styles.text}>
            <Ionicons
              name='calendar'
              style={styles.icon}
            />
            Calender: 
              {event.start_date} : 
              {event.day_of_week} : 
              {event.start_time} - {event.end_time}
          </Text>
          <Text style={styles.text}>
            <Text>
              £
            </Text>
              {Number(event.price) === 0 ? 'Free' : `Price: £${event.price}`}
          </Text>
          <Text style={styles.text}>
            <Ionicons
              name='at'
              style={styles.icon}
            />
            Weblink: {event.website}</Text>
        </View>
      {/* ))} */}
    </View>
    )
}


const styles = StyleSheet.create({
  icon: {
    color: '#31258b',
  },
  tick: {
    color: '#056836',
  },
  list: {
    flexDirection: 'row',
    alignItems:'centre'
  },
  label: {
    fontSize: 14,
    color: '#a0a0b0',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#194988',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#194988',
    marginTop: 2,
  },
  text: {
    fontSize: 15,
    color: '#194988',
    marginTop: 2,
  },
  image: {
    width: 600,
    height: 400
  }
});
