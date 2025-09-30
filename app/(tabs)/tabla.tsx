// app/(tabs)/tabla.tsx
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function Tabla() {
  const [n, setN] = useState('');
  const [lineas, setLineas] = useState<string[]>([]);

  const generar = () => {
    const base = parseInt(n.trim(), 10);
    if (isNaN(base)) {
      setLineas(['Ingrese un entero válido']);
      return;
    }
    const rows = Array.from({ length: 13 }, (_, i) => {
      const k = i + 1;
      return `${base} × ${k} = ${base * k}`;
    });
    setLineas(rows);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Tabla de Multiplicar</Text>
        <Text style={styles.subtitle}>Hasta el 13</Text>

        <TextInput
          value={n}
          onChangeText={setN}
          placeholder="Ingrese un entero (ej. 7)"
          keyboardType="numeric"
          style={styles.input}
          placeholderTextColor="#9CA3AF"
          returnKeyType="done"
        />

        <TouchableOpacity style={styles.button} onPress={generar} activeOpacity={0.85}>
          <Text style={styles.buttonText}>Generar</Text>
        </TouchableOpacity>

        <ScrollView
          style={styles.resultBox}
          contentContainerStyle={styles.resultContent}
        >
          {lineas.map((l, i) => (
            <Text key={i} style={styles.line}>
              {l}
            </Text>
          ))}
        </ScrollView>
      </View>
    </View>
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
    maxWidth: 500,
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
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#111827',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    maxHeight: 300,
  },
  resultContent: {
    padding: 16,
  },
  line: {
    fontSize: 18,
    marginBottom: 8,
    color: '#111827',
  },
});
