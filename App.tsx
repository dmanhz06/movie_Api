import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getMovies } from './services/api';


type Movie = {
  id: string;
  title: string;
  releaseYear: string;
  image : string;
};

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getMovies();
      setMovies(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderMovie = ({ item }: { item: Movie }) => (
    <View style={styles.movieCard}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />
      <Text style={styles.movieTitle}>{item.title}</Text>
      <Text style={styles.year}>{item.releaseYear}</Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="red" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* 🎬 Banner */}
        <Image
          source={{
            uri: 'https://wallpaperaccess.com/full/329583.jpg',
          }}
          style={styles.banner}
        />

        <Text style={styles.header}> Hot Movies</Text>

        {/* 📺 Scroll ngang */}
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id}
          renderItem={renderMovie}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // 🌑 dark mode
  },

  banner: {
    width: '100%',
    height: 200,
  },

  header: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    marginLeft: 150,
    alignItems: 'center',
    justifyContent : 'center',
  },

  movieCard: {
    marginRight: 12,
    width: 140,
    backgroundColor : "#bd2727",
    borderRadius: 10,
    padding: 10,
  },

  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },

  movieTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
  },

  year: {
    color: '#aaa',
    fontSize: 12,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});