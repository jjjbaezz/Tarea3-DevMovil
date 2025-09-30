// app/numerosALetras.tsx
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { numeroALetras } from './utils/numeroALetras';

export default function NumeroALetrasScreen() {
  const [valor, setValor] = useState('');
  const [salida, setSalida] = useState('');

  const convertir = () => {
    const n = parseInt(valor, 10);
    if (!isNaN(n) && n >= 1 && n <= 1000) {
      setSalida(numeroALetras(n));
    } else {
      setSalida('Ingrese un número válido entre 1 y 1000');
    }
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Traductor de Números a Letras</Text>
        <Text style={styles.subtitle}>(1 – 1000)</Text>

        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Ingrese un entero entre 1 y 1000"
          value={valor}
          onChangeText={setValor}
          placeholderTextColor="#9CA3AF"
        />

        <TouchableOpacity style={styles.button} onPress={convertir}>
          <Text style={styles.buttonText}>Convertir</Text>
        </TouchableOpacity>

        {!!salida && <Text style={styles.output}>{salida}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '90%',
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
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    color: '#111827',
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  output: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#111827',
  },
});
