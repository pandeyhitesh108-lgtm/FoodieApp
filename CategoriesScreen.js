import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView
} from 'react-native';

export default function CategoriesScreen({ navigation }) {
  const categories = [
    { name: 'Pizza', emoji: '🍕' },
    { name: 'Burger', emoji: '🍔' },
    { name: 'Pasta', emoji: '🍝' },
    { name: 'Desserts', emoji: '🍰' },
    { name: 'Vegetarian', emoji: '🥗' },
    { name: 'Healthy Food', emoji: '🥑' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Food Categories</Text>

      <View style={styles.grid}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.card}
            onPress={() => navigation.navigate('Search', {
              category: item.name
            })}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0', padding: 20 },
  heading: { fontSize: 26, fontWeight: 'bold', marginVertical: 25, color: '#333' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#FFE0D2', padding: 25, borderRadius: 15, alignItems: 'center', marginBottom: 15 },
  emoji: { fontSize: 40 },
  name: { fontSize: 17, fontWeight: 'bold', marginTop: 10, color: '#C94F2D' },
});