import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { LineItem } from '../types';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface LineItemRowProps {
  item: LineItem;
  onUpdate: (id: string, updates: Partial<LineItem>) => void;
  onDelete: (id: string) => void;
  editable?: boolean;
}

export default function LineItemRow({ item, onUpdate, onDelete, editable = true }: LineItemRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {editable ? (
          <TextInput
            style={[styles.input, styles.nameInput]}
            value={item.name}
            onChangeText={(text) => onUpdate(item.id, { name: text })}
            placeholder="Item name"
            placeholderTextColor={COLORS.textSecondary}
          />
        ) : (
          <Text style={styles.nameText}>{item.name}</Text>
        )}
      </View>
      <View style={styles.right}>
        {editable ? (
          <TextInput
            style={[styles.input, styles.priceInput]}
            value={item.price.toString()}
            onChangeText={(text) => {
              const price = parseFloat(text) || 0;
              onUpdate(item.id, { price });
            }}
            keyboardType="decimal-pad"
            placeholder="0.00"
          />
        ) : (
          <Text style={styles.priceText}>${item.price.toFixed(2)}</Text>
        )}
        {editable && (
          <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
            <Ionicons name="trash-outline" size={20} color={COLORS.error} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 2,
    borderBottomColor: '#E0E0E0',
  },
  left: {
    flex: 2,
  },
  right: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  input: {
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: SPACING.sm,
    fontFamily: FONTS.regular,
    fontSize: 14,
    backgroundColor: COLORS.white,
  },
  nameInput: {
    marginRight: SPACING.md,
  },
  priceInput: {
    width: 80,
    textAlign: 'right',
    marginRight: SPACING.sm,
  },
  nameText: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.text,
  },
  priceText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.text,
  },
  deleteBtn: {
    padding: SPACING.xs,
  },
});