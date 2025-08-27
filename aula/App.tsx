import React, { useState, useEffect } from 'react';
import { View, Text, Switch, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [darkTema, setDarkTema] = useState(false);
  const [nome, setNome] = useState('');

  useEffect(() => {
    carregarTema();
    carregarNome();
  }, []);

  const trocarTema = async (value) => {
    setDarkTema(value);
    await salvarTema(value);
  };

  const salvarTema = async (isDark) => {
    try {
      await AsyncStorage.setItem('@theme', JSON.stringify(isDark));
    } catch (error) {
      console.error('Erro ao salvar o tema:', error);
    }
  };

  const carregarTema = async () => {
    try {
      const stored = await AsyncStorage.getItem('@theme');
      if (stored !== null) {
        setDarkTema(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Erro ao carregar o tema:', error);
    }
  };

  const carregarNome = async () => {
    try {
      const storedNome = await AsyncStorage.getItem('@nome');
      if (storedNome !== null) {
        setNome(storedNome);
      }
    } catch (error) {
      console.error('Erro ao carregar o nome:', error);
    }
  };

  const salvarNome = async () => {
    try {
      await AsyncStorage.setItem('@nome', nome);
    } catch (error) {
      console.error('Erro ao salvar o nome:', error);
    }
  };

  return (
    <View style={darkTema ? styles.containerDark : styles.containerLight}>
      <Text style={styles.title}>Escolha o tema:</Text>
      <Switch
        value={darkTema}
        onValueChange={trocarTema}
      />
      <Text style={styles.greeting}>
        {nome ? `Olá, ${nome}!` : 'Qual o seu nome?'}
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
        onBlur={salvarNome}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  containerLight: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  containerDark: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  greeting: {
    fontSize: 18,
    marginBottom: 10,
    color: '#555',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
    width: '100%',
    backgroundColor: '#fff',
  },
});
