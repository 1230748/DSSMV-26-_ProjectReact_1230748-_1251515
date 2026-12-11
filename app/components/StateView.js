import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

// Reutiliza o padrão loading / error / vazio / dados do TP13 num único componente
const StateView = ({ loading, error, empty, emptyText = 'Sem dados', children }) => {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  if (error !== null && error !== undefined) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Erro: {error}</Text>
      </View>
    );
  }
  if (empty) {
    return (
      <View style={styles.center}>
        <Text>{emptyText}</Text>
      </View>
    );
  }
  return children;
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  error: { color: '#b00020' },
});

export default StateView;
