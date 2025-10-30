import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CameraView from '../components/CameraView';
import { initializeTensorFlow } from '../utils/tensorflowSetup';
import { loadHandposeModel, detectHands } from '../utils/handDetection';
import { recognizeSign } from '../utils/lsmRecognition';

export default function SignToTextScreen() {
  const [recognizedText, setRecognizedText] = useState('');
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [status, setStatus] = useState('Inicializando...');
  const [lastSign, setLastSign] = useState(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setStatus('🔄 Inicializando TensorFlow...');
      const tfReady = await initializeTensorFlow();
      
      if (!tfReady) {
        throw new Error('TensorFlow no se pudo inicializar');
      }
      
      setStatus('🔄 Cargando modelo de detección de manos...');
      await loadHandposeModel();
      
      setStatus('✓ Sistema listo para reconocer señas');
      setIsModelLoaded(true);
    } catch (error) {
      console.error('Error inicializando:', error);
      setStatus('✗ Error: ' + error.message);
      Alert.alert(
        'Error de Inicialización',
        'No se pudo cargar el sistema de reconocimiento. Por favor, reinicia la app.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleHandDetected = async (photo) => {
    if (!isModelLoaded) {
      Alert.alert('Sistema no listo', 'El modelo aún se está cargando...');
      return;
    }

    try {
      setStatus('📸 Procesando imagen...');
      
      // Detectar manos en la imagen
      const predictions = await detectHands(photo.uri);
      
      if (predictions && predictions.length > 0) {
        setStatus('🤚 Mano detectada, reconociendo seña...');
        
        // Reconocer la seña
        const result = recognizeSign(predictions[0].landmarks);
        
        if (result) {
          setLastSign(result);
          setRecognizedText(prev => prev + result.sign + ' ');
          setStatus(`✓ Reconocido: ${result.sign} (${Math.round(result.confidence * 100)}%)`);
        } else {
          setStatus('⚠ No se pudo reconocer la seña');
        }
      } else {
        setStatus('⚠ No se detectó ninguna mano');
      }
      
      // Volver a estado listo después de 2 segundos
      setTimeout(() => {
        if (isModelLoaded) {
          setStatus('✓ Listo para reconocer señas');
        }
      }, 2000);
      
    } catch (error) {
      console.error('Error procesando imagen:', error);
      setStatus('✗ Error procesando imagen');
      Alert.alert('Error', 'Hubo un problema al procesar la imagen');
    }
  };

  const handleClearText = () => {
    Alert.alert(
      'Limpiar texto',
      '¿Estás seguro de que quieres borrar todo el texto reconocido?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Limpiar', 
          style: 'destructive',
          onPress: () => {
            setRecognizedText('');
            setLastSign(null);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.statusBar}>
        <Text style={styles.statusText}>{status}</Text>
      </View>

      <View style={styles.cameraContainer}>
        {isModelLoaded ? (
          <CameraView onHandDetected={handleHandDetected} />
        ) : (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingEmoji}>🤖</Text>
            <Text style={styles.loadingText}>Cargando sistema de reconocimiento...</Text>
            <Text style={styles.loadingSubtext}>Por favor espera un momento</Text>
          </View>
        )}
      </View>

      <View style={styles.textContainer}>
        <View style={styles.textHeader}>
          <Text style={styles.label}>Texto Reconocido:</Text>
          {recognizedText.length > 0 && (
            <TouchableOpacity onPress={handleClearText} style={styles.clearButton}>
              <Text style={styles.clearButtonText}>🗑️ Limpiar</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <ScrollView style={styles.textScroll}>
          <Text style={styles.recognizedText}>
            {recognizedText || 'Las señas reconocidas aparecerán aquí...'}
          </Text>
        </ScrollView>

        {lastSign && (
          <View style={styles.lastSignContainer}>
            <Text style={styles.lastSignLabel}>Última seña:</Text>
            <Text style={styles.lastSignText}>
              {lastSign.sign} ({Math.round(lastSign.confidence * 100)}% confianza)
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  statusBar: {
    backgroundColor: '#2196F3',
    padding: 12,
    alignItems: 'center',
  },
  statusText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  cameraContainer: {
    flex: 2,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  loadingEmoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#666',
  },
  textContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  textHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#ff5252',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textScroll: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  recognizedText: {
    fontSize: 20,
    color: '#333',
    lineHeight: 30,
  },
  lastSignContainer: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  lastSignLabel: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: 'bold',
    marginRight: 8,
  },
  lastSignText: {
    fontSize: 14,
    color: '#1976D2',
  },
});