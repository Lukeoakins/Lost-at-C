import { View, Text, StyleSheet, Image } from 'react-native'
import { useState, useEffect } from 'react'
import { Ionicons } from "@react-native-vector-icons/ionicons";
import OpenInGoogleMaps from '../OpenInGoogleMaps';


export default function EventView({ activity_id, activity }) {
  const id = activity_id ?? activity?.activity_id

  const [event, setEvent] = useState({ ...activity, activity_listing: {} })

  useEffect(() => {
    if (id == null) return
    async function displayEvent() {
      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/activities/${id}`)
        const rawData = await response.json()
        setEvent({ ...activity, ...rawData.activity })
      } catch (err) {
        console.log(err)
      }
    }
    displayEvent()
  }, [id])

  const listing = event.activity_listing ?? {}
  const name = event.activity_name ?? event.name
  const link = event.website ?? event.booking_url

  const accessibilityFeatures = [
    { key: 'is_small_group', label: 'Small group' },
    { key: 'has_trained_staff', label: 'Trained staff' },
    { key: 'has_step_free_access', label: 'Step-free access' },
    { key: 'has_quiet_environment', label: 'Quiet environment' },
    { key: 'has_communication_support', label: 'Communication support' },
    { key: 'has_low_sensory_environment', label: 'Low sensory environment' },
  ]

  return (
    <View style={styles.page}>
      <Text style={styles.title}>{name}</Text>
      <Text>SEND Rating: {event.rating ?? 'No rating available'}</Text>
      <Image
        source={require('../../../assets/Kids Drawing and Painting Weekend Class at Sunny Art Centre.png')}
        style={styles.image}
      />
      <Text style={styles.subtitle}>About</Text>
      <Text style={styles.text}>{event.description}</Text>
      <Text style={styles.text}>Age: {event.age_min} - {event.age_max}</Text>

      <Text>
        {accessibilityFeatures
          .filter((feature) => listing[feature.key] === true)
          .map((feature) => (
            <Text style={styles.list} key={feature.key}>
              <Ionicons name="checkmark-circle" style={styles.tick} />
              {feature.label}
            </Text>
          ))}
      </Text>

      {event.address ? (
        <Text style={styles.text}>
          <Ionicons name="location" style={styles.icon} />
          Address: {event.address}, {event.postcode}
        </Text>
      ) : null}

      {event.start_date ? (
        <Text style={styles.text}>
          <Ionicons name="calendar" style={styles.icon} />
          Calender: {event.start_date} : {event.day_of_week} : {event.start_time} - {event.end_time}
        </Text>
      ) : null}

      <Text style={styles.text}>
        {event.price == null
          ? 'Price not listed'
          : Number(event.price) === 0
          ? 'Free'
          : `Price: £${event.price}`}
      </Text>

      {link ? (
        <Text style={styles.text}>
          <Ionicons name="at" style={styles.icon} />
          Weblink: {link}
        </Text>
      ) : null}
      <OpenInGoogleMaps
      latitude={event.latitude}
      longitude={event.longitude}
    />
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
