import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView as ExpoCameraView, useCameraPermissions } from 'expo-camera';

export default function CameraView({ onHandDetected }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [isProcessing, setIsProcessing] = useState(false);
  const [facing, setFacing] = useState('front');
  const cameraRef = useRef(null);

  useEffect(() => {
    if (permission === null) {
      requestPermission();
    }
  }, [permission]);

  const captureAndProcess = async () => {
    if (cameraRef.current && !isProcessing) {
      setIsProcessing(true);
      
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.5,
          base64: false,
          skipProcessing: true,
        });
        
        console.log('Foto capturada:', photo.uri);
        
        if (onHandDetected) {
          onHandDetected(photo);
        }
      } catch (error) {
        console.error('Error capturando imagen:', error);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  if (permission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.messageText}>Solicitando permisos...</Text>
      </View>
    );
  }
  
  if (permission === false || permission?.granted === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.messageText}>Sin acceso a la cámara</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Conceder Permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ExpoCameraView 
        style={styles.camera} 
        facing={facing}
        ref={cameraRef}
      >
        <View style={styles.overlay}>
          <Text style={styles.instructionText}>
            Coloca tu mano frente a la cámara
          </Text>
          
          <View style={styles.bottomControls}>
            <TouchableOpacity 
              style={styles.flipButton}
              onPress={() => setFacing(facing === 'front' ? 'back' : 'front')}
            >
              <Text style={styles.flipButtonText}>🔄 Voltear</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.captureButton}
              onPress={captureAndProcess}
              disabled={isProcessing}
            >
              <Text style={styles.captureButtonText}>
                {isProcessing ? 'Procesando...' : '📸 Capturar'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ExpoCameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
    padding: 20,
  },
  instructionText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
    borderRadius: 10,
    marginTop: 50,
    fontWeight: 'bold',
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  flipButton: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  flipButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  captureButton: {
    backgroundColor: '#2196F3',
    padding: 20,
    borderRadius: 10,
    flex: 2,
    alignItems: 'center',
  },
  captureButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  messageText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    padding: 20,
  },
  permissionButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    margin: 20,
    alignItems: 'center',
  },
  permissionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});