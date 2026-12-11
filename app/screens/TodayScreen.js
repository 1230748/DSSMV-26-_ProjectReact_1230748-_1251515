import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useBacklog } from '../hooks/useBacklog';
import { useShake } from '../hooks/useShake';
import { STATUS } from '../store/actions/BacklogActions';
import { haptics } from '../utils/haptics';
import StateView from '../components/StateView';

const TodayScreen = () => {
    const { loading, error, data, fetchBacklog, changeStatus } = useBacklog();
    const isFocused = useIsFocused();
    const [pick, setPick] = useState(null);

    useEffect(() => {
        fetchBacklog();
    }, []);

    const candidates = data.filter((item) => item.status === STATUS.BACKLOG);

    const suggest = useCallback(() => {
        if (candidates.length === 0) {
            return;
        }
        // evita repetir o jogo que acabou de sair, se houver alternativas
        const pool = candidates.length > 1 ? candidates.filter((i) => !pick || i.id !== pick.id) : candidates;
        setPick(pool[Math.floor(Math.random() * pool.length)]);
        haptics.medium();
    }, [candidates, pick]);

    // só escuta o abanar quando este ecrã está visível
    useShake(suggest, isFocused);

    const startPlaying = () => {
        changeStatus(pick.id, STATUS.PLAYING);
        haptics.success();
        setPick(null);
    };

    return (
        <StateView loading={loading} error={error} empty={candidates.length === 0}
                   emptyText="Não tens jogos no backlog. Adiciona alguns primeiro!">
            <View style={styles.container}>
                {pick ? (
                    <View style={styles.card}>
                        {pick.cover ? <Image source={{ uri: pick.cover }} style={styles.cover} /> : <View style={styles.cover} />}
                        <Text style={styles.title}>{pick.name}</Text>
                        <Button title="Começar a jogar" onPress={startPlaying} />
                    </View>
                ) : (
                    <Text style={styles.hint}>Abana o telemóvel para sugerir um jogo do teu backlog</Text>
                )}
                <Button title={pick ? 'Sugerir outro' : 'Sugerir um jogo'} onPress={suggest} />
                <Text style={styles.small}>{candidates.length} jogo(s) no backlog</Text>
            </View>
        </StateView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
    card: { alignItems: 'center', marginBottom: 16 },
    cover: { width: 180, height: 240, backgroundColor: '#ccc', borderRadius: 8, marginBottom: 12 },
    title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
    hint: { fontSize: 18, textAlign: 'center', marginBottom: 24 },
    small: { marginTop: 16, color: '#666' },
});

export default TodayScreen;