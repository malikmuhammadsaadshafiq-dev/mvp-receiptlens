import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { COLORS, FONTS, SPACING } from '../constants/theme';

interface NeoButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
  disabled?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function NeoButton({ 
  title, 
  onPress, 
  variant = 'primary',
  loading = false,
  disabled = false 
}: NeoButtonProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value }
    ],
  }));

  const handlePressIn = () => {
    translateX.value = withSpring(2);
    translateY.value = withSpring(2);
  };

  const handlePressOut = () => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
  };

  const backgroundColor = {
    primary: COLORS.accent,
    secondary: COLORS.white,
    danger: COLORS.error,
  }[variant];

  return (
    <AnimatedTouchable
      style={[
        styles.button,
        { backgroundColor },
        animatedStyle,
        (disabled || loading) && styles.disabled
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.black} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 4,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  text: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.black,
    textTransform: 'uppercase',
  },
  disabled: {
    opacity: 0.6,
  },
});