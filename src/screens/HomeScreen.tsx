import React, { useState, useCallback } from 'react';
import { View, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Receipt } from '../types';
import { getReceipts } from '../utils/storage';
import ReceiptCard from '../components/ReceiptCard';
import NeoButton from '../components/NeoButton';
import { COLORS, FONTS, SPACING, globalStyles } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadReceipts = async () => {
    try {
      const data = await getReceipts();
      setReceipts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadReceipts();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReceipts();
    setRefreshing(false);
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="receipt-outline" size={80} color={COLORS.black} style={styles.emptyIcon} />
      <Text style={styles.emptyTitle}>No Receipts Yet</Text>
      <Text style={styles.emptyText}>Scan your first receipt to get started with expense tracking</Text>
      <NeoButton 
        title="Scan Receipt" 
        onPress={() => navigation.navigate('Scan')} 
      />
    </View>
  );

  if (loading) {
    return (
      <View style={globalStyles.center}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={globalStyles.title}>RECEIPTLENS</Text>
        <Text style={styles.subtitle}>{receipts.length} receipts scanned</Text>
      </View>

      {receipts.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={receipts}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <ReceiptCard 
              receipt={item} 
              onPress={() => navigation.navigate('ReceiptDetail', { receiptId: item.id })}
              index={index}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.black} />
          }
          contentContainerStyle={styles.listContent}
        />
      )}

      <Animated.View entering={FadeIn} style={styles.fabContainer}>
        <TouchableOpacity 
          style={globalStyles.fab}
          onPress={() => navigation.navigate('Scan')}
        >
          <Ionicons name="camera" size={28} color={COLORS.black} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  subtitle: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  listContent: {
    paddingBottom: SPACING.xxl * 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  emptyIcon: {
    marginBottom: SPACING.lg,
    opacity: 0.3,
  },
  emptyTitle: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    color: COLORS.text,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptyText: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },
  fabContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  loadingText: {
    fontFamily: FONTS.medium,
    fontSize: 18,
    color: COLORS.text,
  },
});