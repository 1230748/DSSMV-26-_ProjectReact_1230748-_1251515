import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useAuth } from '../hooks/useAuth';

const LoginScreen = () => {
    const { loading, error, login, register } = useAuth();
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [formError, setFormError] = useState(null); // erro de validação local (antes de ir ao servidor)

    const validate = () => {
        if (isRegister && username.trim().length < 3) {
            return 'O username deve ter pelo menos 3 caracteres.';
        }
        if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
            return 'Introduz um email válido.';
        }
        if (isRegister && password.length < 6) {
            return 'A password deve ter pelo menos 6 caracteres.';
        }
        if (!isRegister && password.length === 0) {
            return 'Introduz a password.';
        }
        return null;
    };

    const handleSubmit = () => {
        const problem = validate();
        setFormError(problem);
        if (problem) {
            return;
        }
        if (isRegister) {
            register(username.trim(), email.trim(), password);
        } else {
            login(email.trim(), password);
        }
    };

    const toggleMode = () => {
        setFormError(null);
        setIsRegister(!isRegister);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>NG++</Text>
            {isRegister ? (
                <TextInput style={styles.input} placeholder="Username" value={username}
                           onChangeText={setUsername} autoCapitalize="none" />
            ) : null}
            <TextInput style={styles.input} placeholder="Email" value={email}
                       onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
            <TextInput style={styles.input} placeholder="Password" value={password}
                       onChangeText={setPassword} secureTextEntry />
            {formError || error ? <Text style={styles.error}>{formError || `Erro: ${error}`}</Text> : null}
            <Button title={loading ? 'A carregar...' : (isRegister ? 'Registar' : 'Entrar')}
                    onPress={handleSubmit} disabled={loading} />
            <Button title={isRegister ? 'Já tenho conta' : 'Criar conta'} color="#888"
                    onPress={toggleMode} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24 },
    title: { fontSize: 36, fontWeight: 'bold', textAlign: 'center', marginBottom: 24 },
    input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 4, padding: 8, marginBottom: 12 },
    error: { color: '#b00020', marginBottom: 8 },
});

export default LoginScreen;