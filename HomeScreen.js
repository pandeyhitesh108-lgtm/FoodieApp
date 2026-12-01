import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const categories = [
    '🍕 Pizza',
    '🍔 Burger',
    '🍝 Pasta',
    '🥗 Healthy',
    '🍰 Desserts',
  ];

  const recipes = [
    { name: 'Cheese Pizza', time: '25 min', emoji: '🍕' },
    { name: 'Veg Burger', time: '20 min', emoji: '🍔' },
    { name: 'Creamy Pasta', time: '30 min', emoji: '🍝' },
    { name: 'Chocolate Cake', time: '40 min', emoji: '🍰' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Food Lover!</Text>
          <Text style={styles.heading}>What would you like to cook?</Text>
        </View>
        <Text style={styles.profile}>👤</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="🔍 Search delicious recipes..."
      />
<TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('Categories')}
>
  <Text style={styles.buttonText}>Explore Categories</Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('Search')}
>
  <Text style={styles.buttonText}>Search Recipes</Text>
</TouchableOpacity>
      <Text style={styles.sectionTitle}>Categories</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <TouchableOpacity
  key={index}
  style={styles.category}
  onPress={() => navigation.navigate('Search')}
>
            <Text style={styles.categoryText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Popular Recipes</Text>

    <TouchableOpacity
  key={index}
  style={styles.recipeCard}
  onPress={() => navigation.navigate('RecipeDetails', { recipe })}
>
          <Text style={styles.recipeEmoji}>{recipe.emoji}</Text>
          <View>
            <Text style={styles.recipeName}>{recipe.name}</Text>
            <Text style={styles.recipeTime}>
              Cooking time: {recipe.time}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 35,
  },
  greeting: {
    color: '#FF7043',
    fontSize: 16,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  profile: {
    fontSize: 30,
  },button: {
  backgroundColor: '#FF7043',
  padding: 14,
  borderRadius: 12,
  alignItems: 'center',
  marginVertical: 8,
},

buttonText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: 'bold',
},
  search: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 30,
    marginBottom: 15,
  },
  category: {
    backgroundColor: '#FFE0D2',
    padding: 13,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryText: {
    color: '#C94F2D',
    fontWeight: 'bold',
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  recipeEmoji: {
    fontSize: 42,
    marginRight: 20,
  },
  recipeName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },
  recipeTime: {
    fontSize: 14,
    color: '#777',
    marginTop: 6,
  },
});