import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

type Product = {
  id: string;
  name: string;
  barcode: string;
  quantity: number;
  expirationDate: string;
};

export default function ProductsScreen({ navigation, products }: any) {

  // 🔁 Converte dd/mm/yyyy → Date
  const parseDate = (date: string) => {
    const [day, month, year] = date.split('/');
    return new Date(`${year}-${month}-${day}`);
  };

  // 📅 Calcula dias restantes
  const getDaysRemaining = (date: string) => {
    const today = new Date();
    const expiration = parseDate(date);

    const diffTime = expiration.getTime() - today.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  // 🧠 Status + texto inteligente
  const getStatusInfo = (date: string) => {
    const diffDays = getDaysRemaining(date);

    if (diffDays < 0) {
      return {
        status: 'expired',
        label: `Vencido há ${Math.abs(diffDays)} dias`,
      };
    }

    if (diffDays === 0) {
      return {
        status: 'warning',
        label: 'Vence HOJE',
      };
    }

    if (diffDays <= 7) {
      return {
        status: 'warning',
        label: `Vence em ${diffDays} dias`,
      };
    }

    return {
      status: 'ok',
      label: `Vence em ${diffDays} dias`,
    };
  };

  // 🔥 Ordenação automática
  const sortedProducts = [...products].sort(
    (a, b) =>
      getDaysRemaining(a.expirationDate) -
      getDaysRemaining(b.expirationDate)
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Products
      </Text>

      <FlatList
        data={sortedProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const { status, label } = getStatusInfo(item.expirationDate);

          return (
            <View
              style={[
                styles.item,
                status === 'expired' && styles.expired,
                status === 'warning' && styles.warning,
              ]}
            >
              <Text style={styles.itemText}>
                {item.name}
              </Text>

              <Text>Código: {item.barcode}</Text>
              <Text>Qtd: {item.quantity}</Text>
              <Text>Validade: {item.expirationDate}</Text>

              <Text style={styles.statusText}>
                {label}
              </Text>
            </View>
          );
        }}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('AddProduct')}
      >
        <Text style={styles.buttonText}>
          + Add Product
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
    marginBottom: 16,
  },

  item: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
    marginBottom: 12,
  },

  itemText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  expired: {
    backgroundColor: '#ffcccc',
  },

  warning: {
    backgroundColor: '#fff3cd',
  },

  statusText: {
    marginTop: 8,
    fontWeight: 'bold',
  },

  button: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#d90429',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});