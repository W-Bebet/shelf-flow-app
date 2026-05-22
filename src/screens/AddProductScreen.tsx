import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useState } from 'react';

export default function AddProductScreen({ navigation, setProducts }: any) {

  const [name, setName] = useState('');
  const [barcode, setBarcode] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expirationDate, setExpirationDate] = useState('');

  // 🔧 Formata automaticamente dd/mm/yyyy
  const formatDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');

    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 4)
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;

    return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4, 8)}`;
  };

  // 🧠 Valida data
  const isValidDate = (date: string) => {
    const [day, month, year] = date.split('/');
    const parsed = new Date(`${year}-${month}-${day}`);
    return !isNaN(parsed.getTime());
  };

  const handleAdd = () => {
    if (!name || !barcode || !quantity || !expirationDate) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    if (!isValidDate(expirationDate)) {
      Alert.alert('Erro', 'Data inválida');
      return;
    }

    // 🔥 AGORA FUNCIONA
    setProducts((prev: any) => [
      ...prev,
      {
        id: Date.now().toString(),
        name,
        barcode,
        quantity: Number(quantity),
        expirationDate,
      },
    ]);

    navigation.goBack();
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Add Product
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do produto"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Código de barras"
        value={barcode}
        onChangeText={setBarcode}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Quantidade"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Validade (dd/mm/yyyy)"
        value={expirationDate}
        onChangeText={(text) => setExpirationDate(formatDate(text))}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAdd}
      >
        <Text style={styles.buttonText}>
          Salvar
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  button: {
    height: 52,
    backgroundColor: '#d90429',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});