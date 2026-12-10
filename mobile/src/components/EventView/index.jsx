import { View, Text, StyleSheet, Image, ScrollView, Linking } from 'react-native'
import { useState, useEffect } from 'react'
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from '@/styles/global'
import { getActivityImage } from '@/lib/activityImages'
import SaveBtn from '../SaveBtn'
import OpenInGoogleMaps from '../OpenInGoogleMaps';

const PURPLE = '#5b4de0'

const DAYS = {
  MO: 'Mondays', TU: 'Tuesdays', WE: 'Wednesdays', TH: 'Thursdays',
  FR: 'Fridays', SA: 'Saturdays', SU: 'Sundays',
}

// "Thursdays, 10:30 till 11:30"
function formatSchedule(event) {
  const rule = event.recurrence_rule ?? ''
  let day = event.day_of_week ? `${event.day_of_week}s` : null

  if (rule.includes('FREQ=DAILY')) day = 'Daily'

  const byDay = rule.match(/BYDAY=([A-Z,]+)/)
  if (byDay) {
    day = byDay[1].split(',').map((d) => DAYS[d]).filter(Boolean).join(', ')
  }

  const short = (t) => t?.slice(0, 5)
  const times =
    event.start_time && event.end_time
      ? `${short(event.start_time)} till ${short(event.end_time)}`
      : event.start_time
      ? short(event.start_time)
      : ''

  return [day, times].filter(Boolean).join(', ')
}

const accessibilityFeatures = [
  { key: 'has_quiet_environment', label: 'Quiet Space' },
  { key: 'has_low_sensory_environment', label: 'Sensory Environment' },
  { key: 'has_step_free_access', label: 'Physical Accessibility' },
  { key: 'has_trained_staff', label: 'Staff Training and SEND Awareness' },
  { key: 'has_communication_support', label: 'Communication and Learning Support' },
  { key: 'is_small_group', label: 'Group Setting and Supervision' },
]

function InfoRow({ icon, symbol, children, onPress, isLink }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        {icon ? (
          <Ionicons name={icon} size={24} color={PURPLE} />
        ) : (
          <Text style={styles.symbol}>{symbol}</Text>
        )}
      </View>
      <Text
        style={[styles.text, styles.infoText, isLink && styles.link]}
        onPress={onPress}
      >
        {children}
      </Text>
    </View>
  )
}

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
  const image = getActivityImage(event.activity_id ?? id)
  const schedule = formatSchedule(event)

  const price =
    event.price == null
      ? 'Price not listed'
      : Number(event.price) === 0
      ? 'Free'
      : `£${Number(event.price).toFixed(2)}`

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{name}</Text>
        {event.rating != null ? (
          <View style={styles.rating}>
            <Ionicons name="star" size={44} color={PURPLE} />
            <Text style={styles.ratingText}>{event.rating}/5</Text>
          </View>
        ) : null}
      </View>

      {image ? (
        <Image source={image} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Ionicons name="image-outline" size={48} color={PURPLE} />
        </View>
      )}

      <View style={styles.aboutRow}>
        <Text style={styles.subtitle}>About</Text>
        <SaveBtn activityId={event.activity_id ?? id} />
      </View>
      <Text style={styles.text}>{event.description}</Text>

      <View style={styles.features}>
        {accessibilityFeatures
          .filter((feature) => listing[feature.key] === true)
          .map((feature) => (
            <View style={styles.featureRow} key={feature.key}>
              <Ionicons name="checkmark-circle" size={22} color="#056836" />
              <Text style={[styles.text, styles.featureText]}>{feature.label}</Text>
            </View>
          ))}
      </View>

      {event.address ? (
        <InfoRow icon="location">
          {event.address}{event.postcode ? `, ${event.postcode}` : ''}
        </InfoRow>
      ) : null}

      {schedule ? <InfoRow icon="calendar-outline">{schedule}</InfoRow> : null}

      <InfoRow symbol="£">{price}</InfoRow>

      {link ? (
        <InfoRow icon="at" isLink onPress={() => Linking.openURL(link)}>
          {link}
        </InfoRow>
      ) : null}

      <OpenInGoogleMaps latitude={event.latitude} longitude={event.longitude} />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 40 },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 12,
  },
  title: {
    flex: 1,
    fontSize: 25,
    color: '#194988',
    fontFamily: 'Nunito_700Bold',
    paddingRight: 12,
  },
  rating: { alignItems: 'center' },
  ratingText: { fontSize: 16, color: '#194988', fontFamily: 'Nunito_600SemiBold' },
  image: { width: '100%', height: 200, borderRadius: 4 },
  placeholder: {
    backgroundColor: '#DCF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 4,
  },
  subtitle: { fontSize: 24, color: '#194988', fontFamily: 'Nunito_600SemiBold' },
  text: { fontSize: 16, color: '#194988', fontFamily: 'Nunito_600SemiBold' },
  features: { marginTop: 16, gap: 6 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureText: { flex: 1 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 12 },
  infoIcon: { width: 36, alignItems: 'flex-start' },
  infoText: { flex: 1 },
  symbol: { fontSize: 24, color: PURPLE, fontFamily: 'Nunito_700Bold' },
  link: { textDecorationLine: 'underline' },
})