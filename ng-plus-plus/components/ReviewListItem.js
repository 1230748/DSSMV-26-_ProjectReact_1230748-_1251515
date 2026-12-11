import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ReviewListItem = ({ review, isMine, onEdit, onDelete, onShare }) => {
    return (
        <View style={styles.item}>
            <Text style={styles.author}>{review.username} — {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</Text>
            <Text>{review.text}</Text>
            {isMine ? (
                <View style={styles.actions}>
                    <Button title="Partilhar" onPress={() => onShare(review)} />
                    <Button title="Editar" onPress={() => onEdit(review)} />
                    <Button title="Apagar" color="#b00020" onPress={() => onDelete(review.id)} />
                </View>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    item: { padding: 8, borderBottomWidth: 1, borderColor: '#ddd' },
    author: { fontWeight: 'bold', marginBottom: 4 },
    actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4 },
});

export default ReviewListItem;