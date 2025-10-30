import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  TouchableOpacity, 
 
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AvatarView from '../components/AvatarView';
import { textToSignSequence } from '../utils/lsmRecognition';

export default function TextToSignScreen() {
  const [inputText, setInputText] = useState('');
  const [currentSign, setCurrentSign] = useState('');
  const [signSequence, setSignSequence] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleTranslate = () => {
    if (!inputText.trim()) {
      Alert.alert('Campo vacío', 'Por favor escribe un mensaje primero');
      return;
    }

    try {
      // Convertir texto a secuencia de señas
      const sequence = textToSignSequence(inputText.trim());
      
      if (sequence.length === 0) {
        Alert.alert(
          'Sin traducción',
          'No se encontraron señas para este texto en el diccionario LSM'
        );
        return;
      }

      setSignSequence(sequence);
      setCurrentIndex(0);
      setCurrentSign(sequence[0].name);
      
      // Iniciar animación automática de señas
      playSignSequence(sequence);
      
    } catch (error) {
      console.error('Error traduciendo:', error);
      Alert.alert('Error', 'Hubo un problema al traducir el texto');
    }
  };

  const playSignSequence = (sequence) => {
    let index = 0;
    
    const interval = setInterval(() => {
      index++;
      
      if (index >= sequence.length) {
        clearInterval(interval);
        setCurrentSign('');
        return;
      }
      
      setCurrentIndex(index);
      setCurrentSign(sequence[index].name);
    }, 2000); // 2 segundos por seña
  };

  const handleClear = () => {
    setInputText('');
    setCurrentSign('');
    setSignSequence([]);
    setCurrentIndex(0);
  };

  const getSuggestions = () => {
    return [
      'Hola',
      'Gracias',
      'Por favor',
      'Adiós',
      'Buenos días',
      'Sí',
      'No',
      'Mucho gusto'
    ];
  };

  const handleSuggestionPress = (suggestion) => {
    setInputText(suggestion);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.avatarSection}>
          <AvatarView currentSign={currentSign} />
          
          {signSequence.length > 0 && (
            <View style={styles.progressContainer}>
              <Text style={styles.progressText}>
                Seña {currentIndex + 1} de {signSequence.length}
              </Text>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${((currentIndex + 1) / signSequence.length) * 100}%` }
                  ]} 
                />
              </View>
            </View>
          )}
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.label}>Escribe tu mensaje:</Text>
          
          <TextInput
            style={styles.textInput}
            placeholder="Ejemplo: Hola, buenos días"
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={200}
          />

          <Text style={styles.suggestionLabel}>Sugerencias:</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.suggestionsScroll}
          >
            {getSuggestions().map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionChip}
                onPress={() => handleSuggestionPress(suggestion)}
              >
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[styles.button, styles.clearButton]}
              onPress={handleClear}
            >
              <Text style={styles.buttonText}>🗑️ Limpiar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, styles.translateButton]}
              onPress={handleTranslate}
            >
              <Text style={styles.buttonText}>✨ Traducir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  avatarSection: {
    flex: 2,
    backgroundColor: '#f5f5f5',
  },
  progressContainer: {
    padding: 15,
    backgroundColor: 'white',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2196F3',
  },
  inputSection: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  suggestionLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  suggestionsScroll: {
    marginBottom: 15,
  },
  suggestionChip: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  suggestionText: {
    color: '#1976D2',
    fontSize: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  clearButton: {
    backgroundColor: '#757575',
  },
  translateButton: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});