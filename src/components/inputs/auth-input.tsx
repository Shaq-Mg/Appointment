

import React from 'react';
import { TextInput, StyleSheet, TextStyle } from 'react-native';
import { AppColors } from '../../styles/colors';
import { s, vs } from "react-native-size-matters"

interface AuthInputProps {
    value: string
    onChangeText: (text: string) => void
    placeholder: string
    secureTextEntry?: boolean
    keyboardType?: "default" | "email-address" | "numeric"
    style?: TextStyle
}

const AuthInput: React.FC<AuthInputProps> = ({
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    keyboardType,
    style
}) => {
    return (
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            style={[styles.input, style]}
        />
    );
};

export default AuthInput;

const styles = StyleSheet.create({
    input: {
        height: vs(32),
        borderRadius: s(8),
        borderWidth: 1,
        borderColor: AppColors.borderColor,
        fontSize: s(16),
        backgroundColor: AppColors.background,
        width: "100%",
        paddingHorizontal: s(12), // left/right space
        paddingVertical: vs(4),   // top/bottom space
        marginBottom: vs(12),
    }
});