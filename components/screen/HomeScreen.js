import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View, Text } from 'react-native';

export default function HomeScreen() {

    const navigation = useNavigation();

    return (
        <View style={style.container}>
            <Text>Home Screen</Text>
            <Button onPress={() => navigation.push('Details')}>
                Go to Details
            </Button>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1, 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#a0960eff',
    },
});