import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View, Text } from 'react-native';

export default function DeatailsScreen() {

    const navigation = useNavigation();

    return (
        <View style={style.container}>
            <Text>Deails Screen</Text>
            {/* crea sempre una nuova screen */}
            <Button onPress={() => navigation.push('Details')}>
                Go to Details... again
            </Button>
            {/* Torna alla schermata precedente nello stack */}
            <Button onPress={() => navigation.goBack()}>Go back</Button>
            {/* Rimuove schermate fino a quella indicata */}
            <Button onPress={() => navigation.popTo('Home')}>Go to Home</Button>
            {/* Torna alla prima schermata dello stack */}
            <Button onPress={() => navigation.popToTop()}>
                Go back to first screen in stack
            </Button>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1, 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#fd0202ff',
    },
});