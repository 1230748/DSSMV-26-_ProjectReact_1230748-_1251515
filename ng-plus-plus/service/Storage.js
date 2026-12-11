import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ngplusplus:session';

// Falhas de storage nunca devem rebentar a app: no pior caso o utilizador faz login outra vez.
export async function saveSession(user, token) {
    try {
        await AsyncStorage.setItem(KEY, JSON.stringify({ user, token }));
    } catch (e) {
        // ignorar
    }
}

export async function loadSession() {
    try {
        const raw = await AsyncStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

export async function clearSession() {
    try {
        await AsyncStorage.removeItem(KEY);
    } catch (e) {
        // ignorar
    }
}