
import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface ServicesProps {}

const ServiceScreen = (props: ServicesProps) => {
  return (
    <View style={styles.container}>
      <Text>Services</Text>
    </View>
  );
};

export default ServiceScreen;

const styles = StyleSheet.create({
  container: {}
});
