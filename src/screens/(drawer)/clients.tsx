
import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface ClientsProps {}

const ClientScreen = (props: ClientsProps) => {
  return (
    <View style={styles.container}>
      <Text>Client</Text>
    </View>
  );
};

export default ClientScreen;

const styles = StyleSheet.create({
  container: {}
});
