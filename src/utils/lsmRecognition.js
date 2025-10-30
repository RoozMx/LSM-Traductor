import { extractHandFeatures } from './handDetection';

// Diccionario de señas LSM (Lenguaje de Señas Mexicana)
// Este es un diccionario básico que se expandirá

const LSM_DICTIONARY = {
  // Saludos
  'HOLA': {
    name: 'Hola',
    category: 'saludos',
    description: 'Saludo básico',
  },
  'BUENOS_DIAS': {
    name: 'Buenos días',
    category: 'saludos',
    description: 'Saludo matutino',
  },
  'BUENAS_TARDES': {
    name: 'Buenas tardes',
    category: 'saludos',
    description: 'Saludo vespertino',
  },
  'BUENAS_NOCHES': {
    name: 'Buenas noches',
    category: 'saludos',
    description: 'Saludo nocturno',
  },
  
  // Cortesía
  'GRACIAS': {
    name: 'Gracias',
    category: 'cortesia',
    description: 'Agradecimiento',
  },
  'POR_FAVOR': {
    name: 'Por favor',
    category: 'cortesia',
    description: 'Solicitud cortés',
  },
  'DISCULPA': {
    name: 'Disculpa',
    category: 'cortesia',
    description: 'Pedir disculpas',
  },
  
  // Respuestas básicas
  'SI': {
    name: 'Sí',
    category: 'respuestas',
    description: 'Afirmación',
  },
  'NO': {
    name: 'No',
    category: 'respuestas',
    description: 'Negación',
  },
  
  // Despedidas
  'ADIOS': {
    name: 'Adiós',
    category: 'despedidas',
    description: 'Despedida',
  },
  'HASTA_LUEGO': {
    name: 'Hasta luego',
    category: 'despedidas',
    description: 'Despedida temporal',
  },
  
  // Presentación
  'MUCHO_GUSTO': {
    name: 'Mucho gusto',
    category: 'presentacion',
    description: 'Presentación formal',
  },
  'COMO_ESTAS': {
    name: '¿Cómo estás?',
    category: 'presentacion',
    description: 'Pregunta de cortesía',
  },
  
  // Alfabeto LSM (algunas letras de ejemplo)
  'LETRA_A': { name: 'A', category: 'alfabeto' },
  'LETRA_B': { name: 'B', category: 'alfabeto' },
  'LETRA_C': { name: 'C', category: 'alfabeto' },
};

// Índice rotativo para simulación
let signIndex = 0;
const signKeys = Object.keys(LSM_DICTIONARY);

export const recognizeSign = (landmarks) => {
  if (!landmarks) {
    return null;
  }
  
  try {
    // Extraer características de la mano
    const features = extractHandFeatures(landmarks);
    
    if (!features) {
      return null;
    }
    
    // Para el prototipo, rotamos entre las señas disponibles
    // En producción, aquí compararíamos features con patrones entrenados
    const signKey = signKeys[signIndex];
    const sign = LSM_DICTIONARY[signKey];
    
    signIndex = (signIndex + 1) % signKeys.length;
    
    console.log('Seña reconocida (simulada):', sign.name);
    
    return {
      sign: sign.name,
      confidence: 0.85 + (Math.random() * 0.15), // 85-100%
      key: signKey
    };
    
  } catch (error) {
    console.error('Error reconociendo seña:', error);
    return null;
  }
};

// Función para obtener información de una seña por su clave
export const getSignInfo = (signKey) => {
  return LSM_DICTIONARY[signKey] || null;
};

// Función para buscar seña por texto
export const findSignByText = (text) => {
  const normalizedText = text.toLowerCase().trim();
  
  for (const [key, value] of Object.entries(LSM_DICTIONARY)) {
    if (value.name.toLowerCase() === normalizedText) {
      return {
        key: key,
        ...value
      };
    }
  }
  
  return null;
};

// Función para obtener todas las señas de una categoría
export const getSignsByCategory = (category) => {
  const signs = [];
  
  for (const [key, value] of Object.entries(LSM_DICTIONARY)) {
    if (value.category === category) {
      signs.push({
        key: key,
        ...value
      });
    }
  }
  
  return signs;
};

// Función para obtener el diccionario completo
export const getLSMDictionary = () => {
  return Object.entries(LSM_DICTIONARY).map(([key, value]) => ({
    key: key,
    ...value
  }));
};

// Función para traducir texto a secuencia de señas
export const textToSignSequence = (text) => {
  const words = text.toLowerCase().trim().split(/\s+/);
  const sequence = [];
  
  for (const word of words) {
    const sign = findSignByText(word);
    if (sign) {
      sequence.push(sign);
    } else {
      // Si no existe la palabra completa, deletrear
      for (const char of word) {
        if (/[a-z]/.test(char)) {
          const letterKey = `LETRA_${char.toUpperCase()}`;
          if (LSM_DICTIONARY[letterKey]) {
            sequence.push({
              key: letterKey,
              ...LSM_DICTIONARY[letterKey]
            });
          }
        }
      }
    }
  }
  
  return sequence;
};

export default {
  recognizeSign,
  getSignInfo,
  findSignByText,
  getSignsByCategory,
  getLSMDictionary,
  textToSignSequence
};