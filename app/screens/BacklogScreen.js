import React, { useEffect } from 'react';
import { View, Text, Image, Button, FlatList, StyleSheet } from 'react-native';
import { useBacklog } from '../hooks/useBacklog';
import { useErrorAlert } from '../hooks/useErrorAlert';
import { STATUS } from '../store/actions/BacklogActions';
import StateView from '../components/StateView';

const LABELS = {
    [STATUS.BACKLOG]: 'Backlog',
    [STATUS.PLAYING]: 'Playing',
    [STATUS.COMPLETED]: 'Completed',
    [STATUS.DROPPED]: 'Dropped',
    [STATUS.PLATINUMED]: 'Platinumed'
};

const BacklogScreen = () => {
    const { loading, error, opError, data, fetchBacklog, changeStatus, removeFromBacklog, clearOpError } = useBacklog();
    useErrorAlert(opError, clearOpError);

    useEffect(() => {
        fetchBacklog();
    }, []);

    return (
        <StateView loading={loading} error={error} empty={data.length === 0} emptyText="O teu backlog está vazio">
            <FlatList
                data={data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <View style={styles.row}>
                            {item.cover ? <Image source={{ uri: item.cover }} style={styles.cover} /> : <View style={styles.cover} />}
                            <View style={styles.info}>
                                <Text style={styles.title}>{item.name}</Text>
                                <Text>{LABELS[item.status]}</Text>
                            </View>
                        </View>
                        <View style={styles.actions}>
                            {Object.values(STATUS).filter((s) => s !== item.status).map((s) => (
                                <Button key={s} title={LABELS[s]} onPress={() => changeStatus(item.id, s)} />
                            ))}
                            <Button title="Remover" color="#b00020" onPress={() => removeFromBacklog(item.id)} />
                        </View>
                    </View>
                )}
            />
        </StateView>
    );
};

const styles = StyleSheet.create({
    item: { padding: 8, borderBottomWidth: 1, borderColor: '#ddd' },
    row: { flexDirection: 'row' },
    cover: { width: 50, height: 66, backgroundColor: '#ccc', borderRadius: 4 },
    info: { marginLeft: 12, justifyContent: 'center' },
    title: { fontWeight: 'bold', fontSize: 16 },
    actions: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 6 },
});

export default BacklogScreen;