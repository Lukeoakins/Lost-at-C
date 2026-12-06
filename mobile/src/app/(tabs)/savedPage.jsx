import { globalStyles } from '@/styles/global';
import { Text, ScrollView, FlatList} from 'react-native';


export default function savedScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Saved</Text>
    </ScrollView>
  );
}