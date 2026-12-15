
import { StyleSheet } from 'react-native';
import { useState } from 'react';
import { sharedPaddingHorizontal } from '../../styles/shared-styles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParams } from '../../constants/auth-keys';
import { vs } from 'react-native-size-matters';

import AppSafeView from '../../views/AppSafeView';
import AppButton from '../../components/buttons/app-button';
import AuthInput from '../../components/inputs/auth-input';
import NavigationButton from '../../components/buttons/nav-button';

const Register = () => {

    type AuthNavigationProp = NativeStackNavigationProp<AuthStackParams>;

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const navigation = useNavigation<AuthNavigationProp>();

    return (
        <AppSafeView style={styles.container}>
            <AuthInput placeholder='Email' value={email} onChangeText={setEmail} keyboardType='email-address' />
            <AuthInput placeholder='Password' value={password} onChangeText={setPassword} secureTextEntry />
            <AuthInput placeholder='Password' value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
            <AppButton title='Create account' onPress={() => navigation.navigate('home')} />
            <NavigationButton textMed="Already have an account? " textBold="Sign in"
                onPress={() => navigation.goBack()} />
        </AppSafeView>
    );
};

export default Register;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: vs(72),
        paddingHorizontal: sharedPaddingHorizontal
    }
});