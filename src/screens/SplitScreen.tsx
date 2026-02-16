import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Receipt } from '../types';
import { getReceiptById } from '../utils/storage';
import NeoButton from '../components/NeoButton';
import { COLORS, FONTS, SPACING, globalStyles } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';

type Props = NativeStackScreenProps<RootStackParamList, 'Split'>;

export default function SplitScreen({ route }: Props) {
  const { receiptId } = route.params;
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [peopleCount, setPeopleCount] = useState('2');
  const [splitAmount, setSplitAmount] = useState(0);
  const [selectedMethod, setSelectedMethod] = useState<'venmo' | 'paypal' | null>(null);
  const [qrValue, setQrValue] = useState('');

  useEffect(() => {
    loadReceipt();
  }, [receiptId]);

  useEffect(() => {
    if (receipt) {
      const count = parseInt(peopleCount) || 1;
      const amount = receipt.total / count;
      setSplitAmount(parseFloat(amount.toFixed(2)));
    }
  }, [peopleCount, receipt]);

  const loadReceipt = async () => {
    const data = await getReceiptById(receiptId);
    if (data) {
      setReceipt(data);
      setSplitAmount(parseFloat((data.total / 2).toFixed(2)));
    }
  };

  const generateQR = (method: 'venmo' | 'paypal') => {
    if (!receipt) return;
    setSelectedMethod(method);
    
    const amount = splitAmount.toFixed(2);
    const note = encodeURIComponent(`Split for ${receipt.merchant}`);
    
    if (method === 'venmo') {
      setQrValue(`venmo://paycharge?txn=pay&amount=${amount}&note=${note}`);
    } else {
      setQrValue(`https://paypal.me/placeholder/${amount}`);
    }
  };

  if (!receipt) {
    return (
      <View style={globalStyles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={globalStyles.title}>SPLIT BILL</Text>
        <Text style={styles.merchant}>{receipt.merchant}</Text>
        <Text style={styles.total}>Total: ${receipt.total.toFixed(2)}</Text>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.inputLabel}>Number of People</Text>
        <View style={styles.inputRow}>
          <TouchableOpacity 
            style={styles.adjustButton}
            onPress={() => setPeopleCount(Math.max(1, parseInt(peopleCount || '1') - 1).toString())}
          >
            <Ionicons name="remove" size={24} color={COLORS.black} />
          </TouchableOpacity>
          <TextInput
            style={[globalStyles.input, styles.numberInput]}
            value={peopleCount}
            onChangeText={setPeopleCount}
            keyboardType="number-pad"
            textAlign="center"
          />
          <TouchableOpacity 
            style={styles.adjustButton}
            onPress={() => setPeopleCount((parseInt(peopleCount || '1') + 1).toString())}
          >
            <Ionicons name="add" size={24} color={COLORS.black} />
          </TouchableOpacity>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.eachLabel}>EACH PERSON PAYS</Text>
          <Text style={styles.eachAmount}>${splitAmount.toFixed(2)}</Text>
        </View>
      </View>

      <View style={globalStyles.card}>
        <Text style={styles.sectionTitle}>PAYMENT METHOD</Text>
        <View style={styles.methodButtons}>
          <TouchableOpacity 
            style={[
              styles.methodButton,
              selectedMethod === 'venmo' && styles.methodButtonActive
            ]}
            onPress={() => generateQR('venmo')}
          >
            <Text style={styles.methodText}>Venmo</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.methodButton,
              selectedMethod === 'paypal' && styles.methodButtonActive
            ]}
            onPress={() => generateQR('paypal')}
          >
            <Text style={styles.methodText}>PayPal</Text>
          </TouchableOpacity>
        </View>

        {selectedMethod && qrValue && (
          <View style={styles.qrContainer}>
            <View style={styles.qrWrapper}>
              <QRCode
                value={qrValue}
                size={200}
                color={COLORS.black}
                backgroundColor={COLORS.white}
              />
            </View>
            <Text style={styles.qrLabel}>
              Scan to pay ${splitAmount.toFixed(2)} via {selectedMethod === 'venmo' ? 'Venmo' : 'PayPal'}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Splitting ${receipt.total.toFixed(2)} between {peopleCount} people
        </Text>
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
  merchant: {
    fontFamily: FONTS.medium,
    fontSize: 18,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  total: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    color: COLORS.accent,
    marginTop: SPACING.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.lg,
  },
  adjustButton: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.accent,
    borderWidth: 3,
    borderColor: COLORS.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  numberInput: {
    width: 80,
    marginHorizontal: SPACING.md,
    fontSize: 24,
    fontFamily: FONTS.bold,
  },
  resultBox: {
    backgroundColor: COLORS.accent,
    borderWidth: 4,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: SPACING.lg,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  eachLabel: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.black,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  eachAmount: {
    fontFamily: FONTS.bold,
    fontSize: 36,
    color: COLORS.black,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    letterSpacing: 1,
  },
  methodButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  methodButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 3,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: SPACING.md,
    alignItems: 'center',
    marginHorizontal: SPACING.xs,
  },
  methodButtonActive: {
    backgroundColor: COLORS.accent,
  },
  methodText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.black,
    textTransform: 'uppercase',
  },
  qrContainer: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  qrWrapper: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderWidth: 4,
    borderColor: COLORS.border,
    borderRadius: 12,
  },
  qrLabel: {
    fontFamily: FONTS.medium,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  summary: {
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  summaryText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});