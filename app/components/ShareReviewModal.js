import React, { useRef, useState } from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import ReviewCard from './ReviewCard';
import { haptics } from '../utils/haptics';

const ShareReviewModal = ({ visible, review, game, onClose }) => {
    const cardRef = useRef(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);

    if (!review) {
        return null;
    }

    const handleShare = async () => {
        setBusy(true);
        setError(null);
        try {
            // 1) "fotografa" o cartão -> ficheiro PNG temporário
            const uri = await captureRef(cardRef, { format: 'png', quality: 1, result: 'tmpfile' });
            haptics.success();
            // 2) abre a partilha nativa do sistema com a imagem
            if (!(await Sharing.isAvailableAsync())) {
                setError('A partilha não está disponível neste dispositivo.');
                return;
            }
            await Sharing.shareAsync(uri, {
                mimeType: 'image/png',
                UTI: 'public.png',
                dialogTitle: `${game ? game.name : 'Jogo'} — ${review.rating}/5 no NG++`,
            });
        } catch (e) {
            setError('Não foi possível partilhar o cartão.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                <ReviewCard ref={cardRef} game={game} review={review} />
                {error ? <Text style={styles.error}>{error}</Text> : null}
                <View style={styles.buttons}>
                    <Button title={busy ? 'A preparar...' : 'Partilhar'} onPress={handleShare} disabled={busy} />
                    <Button title="Fechar" color="#888" onPress={onClose} />
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', alignItems: 'center', justifyContent: 'center', padding: 16 },
    buttons: { marginTop: 20, width: 240 },
    error: { color: '#ff8a80', marginTop: 12 },
});

export default ShareReviewModal;