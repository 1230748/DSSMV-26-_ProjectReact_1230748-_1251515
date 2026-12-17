import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { haptics } from '../utils/haptics';

// Create (sem "editing") ou Update (com "editing")
const ReviewForm = ({ editing, onSubmit, onCancel }) => {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    setRating(editing ? editing.rating : 0);
    setText(editing ? editing.text : '');
  }, [editing]);

  const handleStar = (n) => {
    setRating(n);
    setShowError(false);
    haptics.selection(); // feedback ao classificar
  };

  const handleSubmit = () => {
    if (rating === 0) {
      setShowError(true); // a classificação é obrigatória
      return;
    }
    onSubmit(rating, text);
    haptics.success();
    setRating(0);
    setText('');
  };

  return (
      <View style={styles.container}>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
              <TouchableOpacity key={n} onPress={() => handleStar(n)}>
                <Text style={styles.star}>{n <= rating ? '★' : '☆'}</Text>
              </TouchableOpacity>
          ))}
        </View>
        {showError ? <Text style={styles.error}>Escolhe uma classificação de 1 a 5 estrelas.</Text> : null}
        <TextInput
            style={styles.input}
            placeholder="Escreve a tua review..."
            value={text}
            onChangeText={setText}
            multiline
        />
        <Button title={editing ? 'Guardar alterações' : 'Publicar review'} onPress={handleSubmit} />
        {editing ? <Button title="Cancelar" color="#888" onPress={onCancel} /> : null}
      </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 8 },
  stars: { flexDirection: 'row', marginBottom: 8 },
  star: { fontSize: 32, marginRight: 4 },
  error: { color: '#b00020', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 4, minHeight: 60, padding: 8, marginBottom: 8 },
});

export default ReviewForm;