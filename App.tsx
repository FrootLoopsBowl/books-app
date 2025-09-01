
import './global.css';
import { Text } from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

export default function App() {
  return (
    <>
      <SafeAreaView>
        <Text className="text-center text-3xl">
          Bonjour, bienvenue
        </Text>
      </SafeAreaView>
    </>
  );
}


