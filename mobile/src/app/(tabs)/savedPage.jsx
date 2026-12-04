import { globalStyles } from '@/styles/global';
import { Text, ScrollView } from 'react-native';

export default function searchScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Saved</Text>

    </ScrollView>
  );
}