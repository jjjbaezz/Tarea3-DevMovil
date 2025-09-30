// app/sumadora.tsx
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

export default function SumadoraScreen() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [out, setOut] = useState('');
  const [error, setError] = useState('');

  const sumar = () => {
    const n1 = parseFloat(a);
    const n2 = parseFloat(b);

    if (isNaN(n1) || isNaN(n2)) {
      setOut('');
      setError('Ingrese valores numéricos válidos');
      return;
    }
    setError('');
    setOut((n1 + n2).toString());
    Keyboard.dismiss(); 
  };

  const disabled = a.trim() === '' || b.trim() === '';

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Sumadora</Text>
          <Text style={styles.subtitle}>Coloca los numeros a sumar:</Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Primer número"
            placeholderTextColor="#9CA3AF"
            value={a}
            onChangeText={setA}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Segundo número"
            placeholderTextColor="#9CA3AF"
            value={b}
            onChangeText={setB}
            returnKeyType="done"
            blurOnSubmit={true}
            onSubmitEditing={sumar} 
          />

          {!!error && <Text style={styles.error}>{error}</Text>}

          <TouchableOpacity
            style={[styles.button, disabled && styles.buttonDisabled]}
            onPress={sumar}
            activeOpacity={0.85}
            disabled={disabled}
          >
            <Text style={styles.buttonText}>Sumar</Text>
          </TouchableOpacity>

          {!!out && (
            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Resultado</Text>
              <Text style={styles.resultValue}>{out}</Text>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#111827',
    marginBottom: 12,
  },
  error: {
    color: '#B91C1C',
    fontSize: 14,
    marginBottom: 12,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#93C5FD',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
});
