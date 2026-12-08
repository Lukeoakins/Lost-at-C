import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function Filtertags({ filters, setFilters }) {

  const filterOptions = [
    { key: 'smallGroup', label: 'Small group' },
    { key: 'trainedStaff', label: 'Trained staff' },
    { key: 'stepFree', label: 'Step-free access' },
    { key: 'quietEnv', label: 'Quiet environment' },
    { key: 'communicationSupport', label: 'Communication support' },
    { key: 'lowSensory', label: 'Low sensory environment' }
  ]

  function toggleFilter(filterName) {
    setFilters(previousFilters => ({
      ...previousFilters,
      [filterName]: !previousFilters[filterName]
    }))
  }

  return (
    <View style={styles.container}>
      <View style={styles.tags}>
        {filterOptions.map(filter => (
          <Pressable
            key={filter.key}
            onPress={() => toggleFilter(filter.key)}
            style={[
              styles.tag,
              filters[filter.key] && styles.selectedTag
            ]}
          >
            <Text style={styles.tagText}>
              {filter.label}
            </Text>

            <Text style={styles.plus}>
              {filters[filter.key] ? '✓' : '+'}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },

  tag: {
    width: '46%',
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    paddingVertical: 7,
    paddingHorizontal: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  selectedTag: {
    backgroundColor: '#D1E9FF',
    borderWidth: 1,
    borderColor: '#2997FF',
  },

  tagText: {
    fontSize: 14,
    color: '#222',
  },

  plus: {
    fontSize: 15,
    color: '#222',
    marginLeft: 5,
  },
});
