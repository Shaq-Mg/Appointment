
import { StyleSheet, TouchableOpacity } from 'react-native';
import { s, vs } from 'react-native-size-matters'
import React from 'react';
import AppText from '../texts/AppText';
import { sharedPaddingHorizontal } from '../../styles/shared-styles'; 

interface NavigationButtonProps {
    textMed?: string;
    textBold?: string
    onPress: () => void
}

const NavigationButton: React.FC<NavigationButtonProps> = ({ textMed, textBold, onPress }) => {

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <AppText variant='medium'>{textMed}</AppText>
            <AppText variant='bold'>{textBold}</AppText>
        </TouchableOpacity>
    );
};

export default NavigationButton;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        gap: s(2),
        height: vs(8),
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: sharedPaddingHorizontal,
    }
});