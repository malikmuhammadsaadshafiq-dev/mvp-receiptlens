import React, { useState } from 'react';
import { View, Image, StyleSheet, Alert, ScrollView, ActivityIndicator, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Receipt } from '../types';
import { analyzeReceiptImage } from '../api/ai';
import { saveReceipt } from '../utils/storage';
import NeoButton from '../components/NeoButton';
import { COLORS, FONTS, SPACING, globalStyles } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { v4 as uuidv4 } from 'uuid';

type ScanScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Scan'>;
};

export default function ScanScreen({ navigation }: ScanScreenProps) {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required to take photos');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Photo library permission is required');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const processReceipt = async () => {
    if (!imageUri) return;

    setProcessing(true);
    try {
      const extractedData = await analyzeReceiptImage(imageUri);
      
      const newReceipt: Receipt = {
        id: uuidv4(),
        merchant: extractedData.merchant || 'Unknown Merchant',
        date: extractedData.date || new Date().toISOString().split('T')[0],
        total: extractedData.total || 0,
        tax: extractedData.tax || 0,
        subtotal: extractedData.subtotal || 0,
        imageUri: imageUri,
        lineItems: extractedData.lineItems || [],
        createdAt: Date.now(),
      };

      await saveReceipt(newReceipt);
      navigation.replace('ReceiptDetail', { receiptId: newReceipt.id });
    } catch (error) {
      Alert.alert('Error', 'Failed to process receipt. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const clearImage = () => {
    setImageUri(null);
  };

  return (
    <ScrollView style={globalStyles.container} contentContainerStyle={styles.content}>
      <Text style={globalStyles.title}>SCAN RECEIPT</Text>
      
      {!imageUri ? (
        <View style={styles.uploadContainer}>
          <View style={styles.uploadBox}>
            <Ionicons name="camera-outline" size={64} color={COLORS.black} />
            <Text style={styles.uploadText}>Take a photo or upload an image</Text>
            <View style={styles.buttonRow}>
              <NeoButton title="Camera" onPress={takePhoto} variant="primary" />
              <View style={{ width: SPACING.md }} />
              <NeoButton title="Gallery" onPress={pickImage} variant="secondary" />
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.previewContainer}>
          <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="contain" />
          
          {processing ? (
            <View style={styles.processingContainer}>
              <ActivityIndicator size="large" color={COLORS.accent} />
              <Text style={styles.processingText}>Analyzing receipt...</Text>
              <Text style={styles.processingSubtext}>Extracting items and totals</Text>
            </View>
          ) : (
            <View style={styles.actionButtons}>
              <NeoButton title="Process Receipt" onPress={processReceipt} loading={processing} />
              <View style={{ height: SPACING.md }} />
              <NeoButton title="Retake" onPress={clearImage} variant="secondary" />
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: SPACING.lg,
  },
  uploadContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  uploadBox: {
    width: '100%',
    height: 300,
    borderWidth: 4,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
  },
  uploadText: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.textSecondary,
    marginVertical: SPACING.lg,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  previewContainer: {
    flex: 1,
    alignItems: 'center',
  },
  previewImage: {
    width: '100%',
    height: 400,
    borderWidth: 4,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },
  actionButtons: {
    width: '100%',
    marginTop: SPACING.lg,
  },
  processingContainer: {
    marginTop: SPACING.xl,
    alignItems: 'center',
  },
  processingText: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  processingSubtext: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
});