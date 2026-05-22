import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { useState } from 'react';

export default function ReportsScreen({ products }: any) {

  const [refresh, setRefresh] = useState(0);

  // 🔁 Converte data
  const parseDate = (date: string) => {
    const [day, month, year] = date.split('/');
    return new Date(`${year}-${month}-${day}`);
  };

  const getDaysRemaining = (date: string) => {
    const today = new Date();
    const expiration = parseDate(date);

    const diffTime = expiration.getTime() - today.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const expired = (products || []).filter(
    (p: any) => getDaysRemaining(p.expirationDate) < 0
  ).length;

  const warning = (products || []).filter(
    (p: any) => {
      const days = getDaysRemaining(p.expirationDate);
      return days >= 0 && days <= 7;
    }
  ).length;

  const total = (products || []).length;

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Reports</Text>

      <Text style={styles.info}>
        Atualize os dados para visualizar o resumo do estoque.
      </Text>

      {/* 🔄 BOTÃO INTERATIVO */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setRefresh(refresh + 1)}
      >
        <Text style={styles.buttonText}>Atualizar Relatório</Text>
      </TouchableOpacity>

      {/* 📊 RESULTADOS */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Resumo:</Text>

        <Text>📦 Total: {total}</Text>
        <Text>🔴 Vencidos: {expired}</Text>
        <Text>🟡 Próximos: {warning}</Text>
      </View>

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
    marginBottom: 16,
  },

  info: {
    fontSize: 16,
    marginBottom: 16,
    color: '#555',
  },

  button: {
    backgroundColor: '#2b2d42',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 16,
    borderRadius: 12,
  },

  cardTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
});