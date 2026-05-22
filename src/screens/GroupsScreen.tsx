import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function GroupsScreen({ products }: any) {

  const total = (products || []).length;

  const lowStock = (products || []).filter(
    (p: any) => p.quantity <= 5
  ).length;

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Groups</Text>

      <Text style={styles.subtitle}>
        Organização simplificada de produtos
      </Text>

      {/* 📊 CARD PRINCIPAL */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Resumo</Text>

        <Text>📦 Total de produtos: {total}</Text>
        <Text>⚠️ Estoque baixo: {lowStock}</Text>
        <Text>📂 Grupo padrão: Geral</Text>
      </View>

      {/* 💡 EXPLICAÇÃO */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Os produtos são organizados automaticamente em um grupo padrão.
          Essa abordagem simplifica o controle inicial de estoque.
        </Text>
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
    marginBottom: 8,
  },

  subtitle: {
    color: '#666',
    marginBottom: 16,
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },

  cardTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },

  infoBox: {
    padding: 12,
    backgroundColor: '#eef',
    borderRadius: 10,
  },

  infoText: {
    color: '#333',
  },
});