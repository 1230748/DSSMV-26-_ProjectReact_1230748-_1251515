import React, { useEffect, useState } from 'react';
import { View, Text, Image, Button, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useGame } from '../hooks/useGames';
import { useReviews } from '../hooks/useReviews';
import { useBacklog } from '../hooks/useBacklog';
import { useErrorAlert } from '../hooks/useErrorAlert';
import ReviewForm from '../components/ReviewForm';
import ReviewListItem from '../components/ReviewListItem';
import ShareReviewModal from '../components/ShareReviewModal';

const GameDetailScreen = ({ route }) => {
    const { gameId } = route.params;
    const game = useGame();
    const reviews = useReviews();
    const backlog = useBacklog();
    const [editing, setEditing] = useState(null);
    const [sharing, setSharing] = useState(null); // review que está a ser partilhada


    useErrorAlert(reviews.opError, reviews.clearOpError);
    useErrorAlert(backlog.opError, backlog.clearOpError);

    useEffect(() => {
        game.fetchGame(gameId);
        reviews.fetchReviews(gameId);
        backlog.fetchBacklog(); // para saber se o jogo já está no backlog
    }, [gameId]);

    const handleSubmit = (rating, text) => {
        if (editing) {
            reviews.updateReview(editing.id, rating, text);
            setEditing(null);
        } else {
            reviews.createReview(gameId, rating, text);
        }
    };

    const inBacklog = backlog.isInBacklog(gameId);


    const header = (
        <View>
            {game.loading ? <ActivityIndicator style={styles.loader} size="large" /> : null}
            {!game.loading && game.error ? <Text style={styles.error}>Erro: {game.error}</Text> : null}
            {!game.loading && game.data ? (
                <View style={styles.header}>
                    {game.data.cover ? <Image source={{ uri: game.data.cover }} style={styles.cover} /> : null}
                    <Text style={styles.title}>{game.data.name}</Text>
                    <Text>{(game.data.genres || []).join(' • ')}</Text>
                    <Text style={styles.summary}>{game.data.summary}</Text>
                    <Button
                        title={inBacklog ? 'No backlog ✓' : 'Adicionar ao backlog'}
                        disabled={inBacklog}
                        onPress={() => backlog.addToBacklog(game.data)}
                    />
                </View>
            ) : null}
            <ReviewForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
            <Text style={styles.section}>Reviews</Text>
        </View>
    );

    const emptyComponent = reviews.loading
        ? <ActivityIndicator style={styles.loader} />
        : reviews.error
            ? <Text style={styles.error}>Erro a carregar as reviews: {reviews.error}</Text>
            : <Text style={styles.empty}>Ainda não há reviews.</Text>;

    return (
        <View style={styles.flex}>
            <FlatList
                data={reviews.data}
                keyExtractor={(item) => item.id.toString()}
                ListHeaderComponent={header}
                ListEmptyComponent={emptyComponent}
                renderItem={({ item }) => (
                    <ReviewListItem
                        review={item}
                        isMine={item.userId === reviews.userId}
                        onEdit={setEditing}
                        onDelete={reviews.deleteReview}
                        onShare={setSharing}
                    />
                )}
            />
            <ShareReviewModal
                visible={sharing !== null}
                review={sharing}
                game={game.data}
                onClose={() => setSharing(null)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    flex: { flex: 1 },
    header: { padding: 12, alignItems: 'center' },
    cover: { width: 150, height: 200, borderRadius: 6, marginBottom: 8 },
    title: { fontSize: 22, fontWeight: 'bold' },
    summary: { marginVertical: 8 },
    section: { fontSize: 18, fontWeight: 'bold', padding: 8 },
    empty: { padding: 12 },
    loader: { margin: 16 },
    error: { color: '#b00020', padding: 12 },
});

export default GameDetailScreen;