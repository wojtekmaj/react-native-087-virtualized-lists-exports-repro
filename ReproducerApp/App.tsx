/**
 * @format
 */

import {FlatList, StyleSheet, Text, View} from 'react-native';

const data = ['First row', 'Second row'];

function App() {
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => item}
        renderItem={({item}) => <Text style={styles.row}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  row: {
    paddingVertical: 12,
  },
});

export default App;
