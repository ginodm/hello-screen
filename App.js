import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './components/screen/HomeScreen';
import DeatailsScreen from './components/screen/DetailsScreen';

const Stack = createNativeStackNavigator();

function RootStack() {

  return (
    <Stack.Navigator 
      initialRouteName="Home" 
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: 'tomato' },
        headerRight: () => (
          
          <Button onPress={() => navigation.navigate('Details')}> 
          {/* va alla screen se già esiste nello stack */}
            Info
          </Button>
        ),
      })}
    >
      <Stack.Screen 
        name="Home"
        component={HomeScreen}
        options={{ title: 'Overview' }} />

        <Stack.Screen 
        name="Details"
        component={DeatailsScreen}
        options={{ title: 'Details' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {/*Con Expo SDK 54+ translucent={false} ripristina il comportamento classico Android */}
        <StatusBar style="light" translucent={false} />
        <RootStack />
        
      </NavigationContainer>
    </SafeAreaProvider>
    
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
