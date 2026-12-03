import React, { useState } from 'react';
import { View, TextInput, FlatList, StyleSheet } from 'react-native';
import { useGames } from '../hooks/useGames';
import GameListItem from '../components/GameListItem';
import StateView from '../components/StateView';

const SearchScreen = ({ navigation }) => {
  const { loading, error, data, query, searchGames } = useGames();
  const [text, setText] = useState(query);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Pesquisar jogos (IGDB)..."
        value={text}
        onChangeText={setText}
        onSubmitEditing={() => searchGames(text)}
        returnKeyType="search"
      />
      <StateView loading={loading} error={error} empty={data.length === 0}
        emptyText={query ? 'Sem resultados' : 'Pesquisa um jogo'}>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <GameListItem game={item} onPress={(g) => navigation.navigate('GameDetail', { gameId: g.id })} />
          )}
        />
      </StateView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 4, padding: 8, margin: 8 },
});

export default SearchScreen;
