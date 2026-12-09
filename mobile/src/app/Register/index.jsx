
import { useState } from 'react'
import { Stack, useRouter } from 'expo-router'
import {
  View, Text, TextInput, Pressable, ScrollView,
  KeyboardAvoidingView, Platform, StyleSheet,
} from 'react-native'
import { useAuth } from '../../contexts/AuthContexts'
import { colors } from '@/styles/global'

export default function Register() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [dob, setDob] = useState('')
  const [error, setError] = useState('')

  const { register } = useAuth()
  const router = useRouter()

  async function handleSubmit() {
    setError('')

    try {
      await register(username, password, dob)
      router.replace('/Login')
    } catch (err) {
      console.log(err.message)
      setError('Registration failed. Please check your details and try again.')
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          onPress={() => router.replace('/home')}
          style={styles.banner}
        >
          <Text style={styles.logo}>WonderTrail</Text>
          <Text style={styles.tagline}>
            Find fun, SEND friendly activities and events for you and your kids!
          </Text>
        </Pressable>

        <Text style={styles.label}>Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          style={styles.input}
          placeholder="Choose a username"
          placeholderTextColor="#8A9AA8"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholder="Choose a password"
          placeholderTextColor="#8A9AA8"
          secureTextEntry
        />

        <Text style={styles.label}>Date of Birth</Text>
        <TextInput
          value={dob}
          onChangeText={setDob}
          style={styles.input}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#8A9AA8"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.buttons}>
          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.registerBtn,
              pressed && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.registerText}>Register</Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace('/Login')}
            style={({ pressed }) => [
              styles.loginBtn,
              pressed && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.loginText}>Log in</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 80,
    paddingBottom: 40,
  },
  banner: {
    backgroundColor: colors.surface,
    borderRadius: 32,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 48,
    alignItems: 'center',
  },
  logo: {
    fontSize: 44,
    textAlign: 'center',
    fontFamily: 'LilitaOne_400Regular',
    color: colors.logo,
    textShadowColor: colors.logoShadow,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'Nunito_600SemiBold',
    color: colors.text,
    marginTop: 8,
  },
  label: {
    fontSize: 22,
    fontFamily: 'Nunito_600SemiBold',
    color: colors.text,
    marginBottom: 8,
    marginLeft: 6,
  },
  input: {
    backgroundColor: '#F2F8FF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 18,
    fontFamily: 'Nunito_600SemiBold',
    color: colors.text,
    marginBottom: 24,
  },
  error: {
    fontSize: 15,
    fontFamily: 'Nunito_600SemiBold',
    color: colors.alert,
    marginBottom: 12,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  registerBtn: {
    flex: 1,
    backgroundColor: colors.logo,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  registerText: {
    fontSize: 22,
    fontFamily: 'Nunito_600SemiBold',
    color: colors.text,
  },
  loginBtn: {
    flex: 1,
    backgroundColor: '#8FD0FA',
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  loginText: {
    fontSize: 22,
    fontFamily: 'Nunito_600SemiBold',
    color: colors.text,
  },
})
