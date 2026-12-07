import { Text, View, SectionList } from 'react-native';
import { Link } from 'expo-router';


export default function FilteredList() {

  return (
    <View>
      <SectionList>
        <Text>SEND Accessibility</Text>
        <Link href='/quietspacePage'>
          Quiet Space
        </Link>
        <Link href='/sensoryenvPage'>
          Sensory Environment
        </Link>
        <Link href='/physAccessPage'>
          Physical Accessibility
        </Link>
        <Link href='/stfTrain&AwarePage'>
          Staff Training & SEND Awareness
        </Link>
        <Link href='/communicate&learnSuppPage'>
          Communication & Learning Support
        </Link>
        <Link href='/groupSet&SupPage'>
          Group Setting & Supervision
        </Link>
      </SectionList>

    </View>
  );
}
