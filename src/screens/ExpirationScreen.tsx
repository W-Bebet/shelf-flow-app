import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

export default function ExpirationScreen({ products }: any) {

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

  const filtered = (products || []).filter((p: any) => {
    const days = getDaysRemaining(p.expirationDate);
    return days <= 7;
  });

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Expiration</Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const days = getDaysRemaining(item.expirationDate);

          return (
            <View style={styles.item}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>
                {days < 0
                  ? `🔴 Vencido`
                  : `🟡 Vence em ${days} dias`}
              </Text>
            </View>
          );
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  item: {
    backgroundColor: '#f2f2f2',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  name: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
});