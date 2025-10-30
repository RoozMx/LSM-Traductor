import * as tf from '@tensorflow/tfjs';

let isTfReady = false;

export const initializeTensorFlow = async () => {
  if (isTfReady) {
    console.log('TensorFlow ya está inicializado');
    return true;
  }
  
  try {
    console.log('Inicializando TensorFlow.js...');
    
    // Esperar a que TensorFlow esté listo
    await tf.ready();
    
    console.log('✓ TensorFlow.js inicializado correctamente');
    console.log('  Versión:', tf.version.tfjs);
    console.log('  Backend:', tf.getBackend());
    
    isTfReady = true;
    return true;
  } catch (error) {
    console.error('✗ Error inicializando TensorFlow:', error);
    return false;
  }
};

export const isTensorFlowReady = () => isTfReady;

// Función auxiliar para convertir imagen a tensor
export const imageToTensor = async (imageData, width, height) => {
  try {
    const imageTensor = tf.browser.fromPixels(imageData);
    const resized = tf.image.resizeBilinear(imageTensor, [width, height]);
    const normalized = resized.div(255.0);
    return normalized;
  } catch (error) {
    console.error('Error convirtiendo imagen a tensor:', error);
    return null;
  }
};