import React, { forwardRef } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

// É ESTA view que é fotografada (captureRef) e partilhada como imagem.
// collapsable={false} é obrigatório no Android, senão a view pode não existir para captura.
const ReviewCard = forwardRef(({ game, review }, ref) => {
    return (
        <View ref={ref} collapsable={false} style={styles.card}>
            <View style={styles.top}>
                {game && game.cover ? <Image source={{ uri: game.cover }} style={styles.cover} /> : <View style={styles.cover} />}
                <View style={styles.info}>
                    <Text style={styles.title} numberOfLines={3}>{game ? game.name : ''}</Text>
                    <Text style={styles.stars}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</Text>
                </View>
            </View>
            <Text style={styles.text} numberOfLines={8}>{review.text || 'Sem comentário.'}</Text>
            <View style={styles.footer}>
                <Text style={styles.author}>— {review.username}</Text>
                <Text style={styles.brand}>NG++</Text>
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    card: { width: 320, backgroundColor: '#1b1f3b', borderRadius: 16, padding: 16 },
    top: { flexDirection: 'row', marginBottom: 12 },
    cover: { width: 90, height: 120, borderRadius: 8, backgroundColor: '#444' },
    info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
    title: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
    stars: { color: '#ffc83d', fontSize: 28, marginTop: 8 },
    text: { color: '#e8e8f0', fontSize: 15, lineHeight: 21 },
    footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
    author: { color: '#aab' },
    brand: { color: '#7c8cff', fontWeight: 'bold' },
});

export default ReviewCard;