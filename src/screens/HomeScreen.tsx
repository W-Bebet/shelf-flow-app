import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import DashboardCard from '../components/DashboardCard';

export default function HomeScreen({ navigation, products }: any) {

  // 🔁 Converte dd/mm/yyyy → Date
  const parseDate = (date: string) => {
    const [day, month, year] = date.split('/');
    return new Date(`${year}-${month}-${day}`);
  };

  // 📅 Dias restantes
  const getDaysRemaining = (date: string) => {
    const today = new Date();
    const expiration = parseDate(date);

    const diffTime = expiration.getTime() - today.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  // 🔴 Vencidos
  const expired = products.filter(
    (p: any) => getDaysRemaining(p.expirationDate) < 0
  ).length;

  // 🟡 Próximos
  const warning = products.filter(
    (p: any) => {
      const days = getDaysRemaining(p.expirationDate);
      return days >= 0 && days <= 7;
    }
  ).length;

  // 📦 Total
  const total = products.length;

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Shelf Flow
      </Text>

      <Text style={styles.subtitle}>
        Dashboard
      </Text>

      {/* 🔥 DASHBOARD BONITO */}
      <View style={styles.dashboard}>

        <View style={[styles.cardStat, styles.cardExpired]}>
          <Text style={styles.cardNumber}>{expired}</Text>
          <Text style={styles.cardLabel}>Vencidos</Text>
        </View>

        <View style={[styles.cardStat, styles.cardWarning]}>
          <Text style={styles.cardNumber}>{warning}</Text>
          <Text style={styles.cardLabel}>Próximos</Text>
        </View>

        <View style={[styles.cardStat, styles.cardTotal]}>
          <Text style={styles.cardNumber}>{total}</Text>
          <Text style={styles.cardLabel}>Total</Text>
        </View>

      </View>

      {/* 📊 Menu */}
      <View style={styles.grid}>

        <DashboardCard
          title="📦 Products"
          onPress={() => navigation.navigate('Products')}
        />

        <DashboardCard
          title="👥 Groups"
          onPress={() => navigation.navigate('Groups')}
        />

        <DashboardCard
          title="⚠️ Expiration"
          onPress={() => navigation.navigate('Expiration')}
        />

        <DashboardCard
          title="📊 Reports"
          onPress={() => navigation.navigate('Reports')}
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 32,
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },

  // 🔥 DASHBOARD NOVO
  dashboard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  cardStat: {
    width: '30%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },

  cardNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },

  cardLabel: {
    color: '#fff',
    marginTop: 4,
  },

  cardExpired: {
    backgroundColor: '#d90429',
  },

  cardWarning: {
    backgroundColor: '#f48c06',
  },

  cardTotal: {
    backgroundColor: '#2b2d42',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});