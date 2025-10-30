import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function AvatarView({ currentSign }) {
  // Por ahora usaremos un avatar simple
  // Más adelante integraremos animaciones Lottie
  
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarPlaceholder}>👤</Text>
      </View>
      
      <Text style={styles.signText}>
        {currentSign ? `Mostrando: ${currentSign}` : 'Esperando texto...'}
      </Text>
      
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          El avatar mostrará la seña correspondiente
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  avatarContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarPlaceholder: {
    fontSize: 100,
  },
  signText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  infoBox: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  infoText: {
    color: 'white',
    textAlign: 'center',
  },
});