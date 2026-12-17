import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import Login from './src/screens/auth/login';
import DrawerNavigator from './src/screens/(drawer)/_layout';

export default function App() {
  function pressed() { }

  return (
    <NavigationContainer>
      <DrawerNavigator/>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {},
});
