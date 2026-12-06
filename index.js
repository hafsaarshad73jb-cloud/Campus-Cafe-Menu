import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const CAFE_NAME = 'Campus Corner Cafe';

const MENU_ITEMS = [
  { id: '1', name: 'Zinger Burger', price: 350, details: 'Crispy chicken fillet with mayo and lettuce' },
  { id: '2', name: 'Club Sandwich', price: 280, details: 'Toasted bread with chicken, egg, and fries' },
  { id: '3', name: 'Cold Coffee', price: 220 },
  { id: '4', name: 'Chicken Biryani', price: 300, details: 'Spiced basmati rice with raita' },
  { id: '5', name: 'Masala Fries', price: 120 },
]
export default function IndexScreen() {
  const [itemCount, setItemCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleSelectItem = (item) => {
    setItemCount((prev) => prev + 1);
    setTotalPrice((prev) => prev + item.price);
  };

  const handleClear = () => {
    setItemCount(0);
    setTotalPrice(0);
  };

  const countLabel =
    MENU_ITEMS.length === 0
      ? 'No items found'
      : `${MENU_ITEMS.length} items on the menu`;

  return (
    <View style={styles.container}>
      <Text style={styles.cafeTitle}>{CAFE_NAME}</Text>
      <Text style={styles.countText}>{countLabel}</Text>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleSelectItem(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Items: {itemCount}</Text>
          <Text style={styles.summaryText}>Total: Rs. {totalPrice}</Text>
        </View>
        <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
          <Text style={styles.clearBtnText}>Clear Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F8FAFC',
  },
  cafeTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 1,
  },
  countText: {
    fontSize: 12,
    color: '#334155',
    marginBottom: 6,
  },
  listContent: {
    paddingBottom: 4,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  clearBtn: {
    marginTop: 2,
    backgroundColor: '#DC2626',
    paddingVertical: 7,
    borderRadius: 6,
    alignItems: 'center',
  },
  clearBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});