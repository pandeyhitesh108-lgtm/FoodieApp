import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Image, ActivityIndicator
} from 'react-native';

export default function SearchScreen({ navigation, route }) {
  const [search, setSearch] = useState(
    route?.params?.category || 'chicken'
  );
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRecipes = async (query) => {
    if (!query.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
      );

      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (error) {
      alert('Unable to load recipes. Check your internet connection.');
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchRecipes(search);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Find Recipes 🍽️</Text>

      <TextInput
        style={styles.input}
        placeholder="Search your favourite food..."
        value={search}
        onChangeText={setSearch}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => fetchRecipes(search)}
      >
        <Text style={styles.buttonText}>Search Recipes</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#FF7043" />}

      <ScrollView>
        {recipes.map((item) => (
          <TouchableOpacity
            key={item.idMeal}
            style={styles.card}
            onPress={() => navigation.navigate('RecipeDetails', {
              recipe: item
            })}
          >
            <Image
              source={{ uri: item.strMealThumb }}
              style={styles.image}
            />
            <Text style={styles.name}>{item.strMeal}</Text>
          </TouchableOpacity>
        ))}

        {!loading && recipes.length === 0 && (
          <Text style={styles.empty}>No recipes found.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 20,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  button: {
    backgroundColor: '#FF7043',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFE0D2',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777',
  },
});