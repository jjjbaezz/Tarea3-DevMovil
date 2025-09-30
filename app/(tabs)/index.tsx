import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/Mi-foto.png')}
          style={styles.avatar}
        />

        <Text style={styles.title}>Perfil</Text>

        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.value}>Justin</Text>

        <Text style={styles.label}>Apellido</Text>
        <Text style={styles.value}>Baez</Text>

        <Text style={styles.label}>Correo</Text>
        <Text style={styles.value}>jjjbaezm@gmail.com</Text>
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
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#E5E7EB',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 8,
  },
  value: {
    fontSize: 18,
    fontWeight: '500',
    color: '#111827',
  },
  note: {
    marginTop: 16,
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
