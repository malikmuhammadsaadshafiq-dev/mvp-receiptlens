import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Receipt } from '../types';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface ReceiptCardProps {
  receipt: Receipt;
  onPress: () => void;
  index: number;
}

export default function ReceiptCard({ receipt, onPress, index }: ReceiptCardProps) {
  const formattedDate = new Date(receipt.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <Animated.View entering={FadeInUp.delay(index * 100)}>
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
        <View style={styles.header}>
          <Text style={styles.merchant}>{receipt.merchant}</Text>
          <Text style={styles.amount}>${receipt.total.toFixed(2)}</Text>
        </View>
        <View style={styles.details}>
          <View style={styles.row}>
            <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.date}>{formattedDate}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="receipt-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.items}>{receipt.lineItems.length} items</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 4,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: SPACING.lg,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    shadowColor: COLORS.black,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  merchant: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.text,
    flex: 1,
  },
  amount: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    color: COLORS.accent,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  items: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
});