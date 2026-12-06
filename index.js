import { FlatList, StyleSheet, Text, View } from 'react-native';

const CAFE_NAME = 'Campus Corner Cafe';

const MENU_ITEMS = [
  { id: '1', name: 'Zinger Burger', price: 350, details: 'Crispy chicken fillet with mayo and lettuce' },
  { id: '2', name: 'Club Sandwich', price: 280, details: 'Toasted bread with chicken, egg, and fries' },
  { id: '3', name: 'Cold Coffee', price: 220 },
  { id: '4', name: 'Chicken Biryani', price: 300, details: 'Spiced basmati rice with raita' },
  { id: '5', name: 'Masala Fries', price: 120 },
];

export default function IndexScreen() {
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
          <View>
            <Text>{item.name} - Rs. {item.price}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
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
});
