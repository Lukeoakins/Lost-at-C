import { Text, ScrollView } from 'react-native';
import { globalStyles } from '@/styles/global';

export default function searchScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Chat</Text>

    </ScrollView>
  );
}