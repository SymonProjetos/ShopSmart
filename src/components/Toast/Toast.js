import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './Toast.styles';

export default function Toast({ visible, message, type = 'success', onClose, duration = 5000 }) {
  useEffect(() => {
    let timer;
    if (visible && duration > 0) {
      timer = setTimeout(() => {
        if (onClose) onClose();
      }, duration);
    }
    return () => clearTimeout(timer);
  }, [visible, duration, onClose]);

  if (!visible) return null;

  const isSuccess = type === 'success';
  const backgroundColor = isSuccess ? '#E8F5E9' : '#FFEBEE';
  const iconColor = isSuccess ? '#00C853' : '#F44336';
  const iconName = isSuccess ? 'check-circle' : 'error';
  const textColor = isSuccess ? '#2E7D32' : '#C62828';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <MaterialIcons name={iconName} size={24} color={iconColor} />
      <Text style={[styles.message, { color: textColor }]}>{message}</Text>
      <TouchableOpacity onPress={onClose}>
        <MaterialIcons name="close" size={24} color="#555" />
      </TouchableOpacity>
    </View>
  );
}
