
import React from 'react';
import { Text, StyleSheet, TextStyle, TextProps } from 'react-native';
import { s } from 'react-native-size-matters';
import { AppColors } from '../../styles/colors';

interface AppTextProps extends TextProps {
    children: React.ReactNode;
    style?: TextStyle | TextStyle[]
    variant?: "bold" | "semibold" | "medium"
};

const AppText = ({ children, style, variant = "medium", ...props }: AppTextProps) => {
    return (
        <Text style={[styles[variant], style]} {...props}>
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    bold: {
        fontSize: s(16),
        color: AppColors.black,
        fontWeight: "bold",
    },
    semibold: {
        fontSize: s(18),
        color: AppColors.black,
        fontWeight: '600',
    },
    medium: {
        fontSize: s(16),
        color: AppColors.black,
        fontWeight: '400',
    }
});

export default AppText;