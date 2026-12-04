import { globalStyles } from '@/styles/global';
import { Text, ScrollView } from 'react-native';
import { Filtertags, SearchForm } from '@/components';

export default function searchScreen() {
  
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Search</Text>
      <SearchForm />
      <Filtertags />

    </ScrollView>
  );
}