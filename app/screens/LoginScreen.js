import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useAuth } from '../hooks/useAuth';

const LoginScreen = () => {
  const { loading, error, login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (isRegister) {
      register(username, email, password);
    } else {
      login(email, password);
    }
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
      {error ? <Text style={styles.error}>Erro: {error}</Text> : null}
      <Button title={loading ? 'A carregar...' : (isRegister ? 'Registar' : 'Entrar')}
        onPress={handleSubmit} disabled={loading} />
      <Button title={isRegister ? 'Já tenho conta' : 'Criar conta'} color="#888"
        onPress={() => setIsRegister(!isRegister)} />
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
