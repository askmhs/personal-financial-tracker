import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AnggaranScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Anggaran Screen</Text>
    </View>
  );
};

export default AnggaranScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
