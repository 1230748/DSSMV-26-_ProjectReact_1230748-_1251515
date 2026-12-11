import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const GameListItem = ({ game, onPress }) => {
  return (
    <TouchableOpacity style={styles.item} onPress={() => onPress(game)}>
      {game.cover ? <Image source={{ uri: game.cover }} style={styles.cover} /> : <View style={styles.cover} />}
      <View style={styles.info}>
        <Text style={styles.title}>{game.name}</Text>
        {game.releaseYear ? <Text>{game.releaseYear}</Text> : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: { flexDirection: 'row', padding: 8, borderBottomWidth: 1, borderColor: '#ddd' },
  cover: { width: 60, height: 80, backgroundColor: '#ccc', borderRadius: 4 },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  title: { fontWeight: 'bold', fontSize: 16 },
});

export default GameListItem;
