
import React from 'react';
import AppText from '../texts/AppText';

import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors } from '../../styles/colors';
import { s, vs } from 'react-native-size-matters'

interface AppButtonProps {
  onPress: () => void;
  title: string;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle | ViewStyle[]
  disabled?: boolean;
}

const AppButton: React.FC<AppButtonProps> = ({
  onPress,
  title,
  textColor = AppColors.white,
  disabled = false
}) => {

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.button, styles.shadow, { backgroundColor: disabled ? AppColors.disabledGray : undefined }]}
      disabled={disabled}
    >
      <LinearGradient
                colors={['#6366F1', '#4F46E5']}
                style={styles.button}
            >
      <AppText style={[styles.textTitle, { color: textColor }]} variant='bold'>{title}</AppText>
            </LinearGradient>
    </TouchableOpacity>
  );

};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: vs(40),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(20),
    alignSelf: "center",
    marginTop: vs(12),
  },
      shadow: {
        borderRadius: vs(12),
        // iOS
        shadowColor: AppColors.black,
        shadowOffset: {
            width: s(4),
            height: vs(4),
        },
        shadowOpacity: 0.35,
        shadowRadius: s(4),
        // Android
        elevation: s(4),
    },

  textTitle: {
    fontSize: s(16)
  }
});