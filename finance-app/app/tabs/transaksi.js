import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TransaksiScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Transaksi Screen</Text>
    </View>
  );
};

export default TransaksiScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
