
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthRoute, AuthStackParams } from '../../constants/auth-keys';
import { vs } from 'react-native-size-matters';
import { sharedPaddingHorizontal } from '../../styles/shared-styles';

import AppSafeView from '../../views/AppSafeView';
import AuthInput from '../../components/inputs/auth-input';
import AppButton from '../../components/buttons/app-button';
import NavigationButton from '../../components/buttons/nav-button';


const SignInScreen = () => {

    type AuthNavigationProp = NativeStackNavigationProp<AuthStackParams>;

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigation = useNavigation<AuthNavigationProp>();

    return (
        <AppSafeView style={styles.container}>
            <AuthInput placeholder='Email' value={email} onChangeText={setEmail} keyboardType='email-address' />
            <View style={styles.passwordContainer}>
                <AuthInput placeholder='Password' value={password} onChangeText={setPassword} secureTextEntry />
                <NavigationButton textBold="Forgot password?"
                    onPress={() => navigation.navigate(AuthRoute.register)} />
            </View>
            <AppButton title='Sign In' onPress={() => navigation.navigate('home')} />
            <NavigationButton textMed="Don't have an account? " textBold="Sign up"
                onPress={() => navigation.navigate(AuthRoute.register)} />
        </AppSafeView>
    );
};

export default SignInScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: vs(72),
        paddingHorizontal: sharedPaddingHorizontal
    },
    passwordContainer: {
        flex: 0.2,
        alignItems: "flex-end",
        width: "100%",
    }
});