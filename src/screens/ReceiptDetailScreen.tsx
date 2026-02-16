import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert, Image, TextInput, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Receipt, LineItem } from '../types';
import { getReceiptById, saveReceipt, deleteReceipt } from '../utils/storage';
import NeoButton from '../components/NeoButton';
import LineItemRow from '../components/LineItemRow';
import { COLORS, FONTS, SPACING, globalStyles } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { v4 as uuidv4 } from 'uuid';

type Props = NativeStackScreenProps<RootStackParamList, 'ReceiptDetail'>;

export default function ReceiptDetailScreen({ navigation, route }: Props) {
  const { receiptId } = route.params;
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [loading, setLoading] = useState(true);
  const [editedMerchant, setEditedMerchant] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadReceipt();
  }, [receiptId]);

  const loadReceipt = async () => {
    const data = await getReceiptById(receiptId);
    if (data) {
      setReceipt(data);
      setEditedMerchant(data.merchant);
    }
    setLoading(false);
  };

  const handleUpdateLineItem = (id: string, updates: Partial<LineItem>) => {
    if (!receipt) return;
    const updatedItems = receipt.lineItems.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    const subtotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + receipt.tax;
    setReceipt({ ...receipt, lineItems: updatedItems, subtotal, total });
  };

  const handleDeleteLineItem = (id: string) => {
    if (!receipt) return;
    Alert.alert(
      'Delete Item',
      'Are you sure you want to remove this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            const updatedItems = receipt.lineItems.filter(item => item.id !== id);
            const subtotal = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = subtotal + receipt.tax;
            setReceipt({ ...receipt, lineItems: updatedItems, subtotal, total });
          }
        }
      ]
    );
  };

  const handleAddLineItem = () => {
    if (!receipt) return;
    const newItem: LineItem = {
      id: uuidv4(),
      name: 'New Item',
      price: 0,
      quantity: 1
    };
    setReceipt({ ...receipt, lineItems: [...receipt.lineItems, newItem] });
  };

  const handleSave = async () => {
    if (!receipt) return;
    try {
      await saveReceipt({ ...receipt, merchant: editedMerchant });
      setIsEditing(false);
      Alert.alert('Success', 'Receipt updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to save receipt');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Receipt',
      'Are you sure you want to delete this receipt? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            await deleteReceipt(receiptId);
            navigation.goBack();
          }
        }
      ]
    );
  };

  if (loading || !receipt) {
    return (
      <View style={globalStyles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        {isEditing ? (
          <TextInput
            style={[globalStyles.input, styles.merchantInput]}
            value={editedMerchant}
            onChangeText={setEditedMerchant}
            autoFocus
          />
        ) : (
          <Text style={globalStyles.title}>{receipt.merchant}</Text>
        )}
        <Text style={styles.date}>{new Date(receipt.date).toLocaleDateString()}</Text>
      </View>

      {receipt.imageUri ? (
        <Image source={{ uri: receipt.imageUri }} style={styles.receiptImage} />
      ) : null}

      <View style={globalStyles.card}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>LINE ITEMS</Text>
          <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
            <Text style={styles.editText}>{isEditing ? 'Done' : 'Edit'}</Text>
          </TouchableOpacity>
        </View>

        {receipt.lineItems.map((item) => (
          <LineItemRow
            key={item.id}
            item={item}
            onUpdate={handleUpdateLineItem}
            onDelete={handleDeleteLineItem}
            editable={isEditing}
          />
        ))}

        {isEditing && (
          <TouchableOpacity style={styles.addButton} onPress={handleAddLineItem}>
            <Ionicons name="add-circle" size={24} color={COLORS.accent} />
            <Text style={styles.addButtonText}>Add Item</Text>
          </TouchableOpacity>
        )}

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>${receipt.subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tax</Text>
          <Text style={styles.totalValue}>${receipt.tax.toFixed(2)}</Text>
        </View>
        <View style={[styles.totalRow, styles.grandTotal]}>
          <Text style={styles.grandTotalLabel}>TOTAL</Text>
          <Text style={styles.grandTotalValue}>${receipt.total.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        {isEditing && (
          <NeoButton title="Save Changes" onPress={handleSave} />
        )}
        <View style={{ height: SPACING.md }} />
        <NeoButton 
          title="Split Bill" 
          onPress={() => navigation.navigate('Split', { receiptId })} 
          variant="secondary"
        />
        <View style={{ height: SPACING.md }} />
        <NeoButton 
          title="Delete Receipt" 
          onPress={handleDelete} 
          variant="danger"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  merchantInput: {
    fontSize: 24,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  date: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  receiptImage: {
    width: '90%',
    height: 200,
    alignSelf: 'center',
    borderRadius: 8,
    marginBottom: SPACING.lg,
    borderWidth: 3,
    borderColor: COLORS.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  editText: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.accent,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  totalLabel: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  totalValue: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.text,
  },
  grandTotal: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 2,
    borderTopColor: COLORS.border,
  },
  grandTotalLabel: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.text,
  },
  grandTotalValue: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    color: COLORS.accent,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  addButtonText: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.accent,
    marginLeft: SPACING.sm,
  },
  actions: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
});