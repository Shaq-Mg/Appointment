import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AppButton from './src/components/buttons/app-button';

export default function App() {
  function pressed() { }

  return (
    <View style={styles.container}>
      <AppButton title='press me' onPress={pressed}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
