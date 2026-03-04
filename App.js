import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useFonts } from 'expo-font';

export default function App() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleValidation = () => {
    if (email === '' || password === '') {
      setMessage('Por favor, completa todos los campos');
    } else if (!email.includes('@')) {
      setMessage('Por favor, ingresa un email valido');
    } else if (password.length < 6) {
      setMessage('Por favor, ingresa una contraseña valida');
    } else if (email === 'admin@test.com' && password === '123456') {
      setTimeout(() => setMessage('Bienvenido!'), 2000, setMessage('Cargando...'));
    } else {
      setTimeout(() => setMessage('Credenciales incorrectas'), 2000, setMessage('Cargando...'));
    }
  }

  const [fontsLoaded] = useFonts({
    Insta: require('./assets/fonts/VeganStylePersonalUse-5Y58.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>Instagram</Text>
      </View>

      <View style={styles.title}>
        <Text style={styles.titleText}>Login</Text>
      </View>

      <View style={styles.inputs}>
        <View style={styles.input}>
          <TextInput
            style={{ color: 'white' }}
            placeholder="Escribe tu email"
            placeholderTextColor='#AAAAAA'
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <View style={styles.input}>
          <TextInput
            style={{ color: 'white' }}
            placeholder="Escribe tu contraseña"
            placeholderTextColor='#AAAAAA'
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
          />
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleValidation} style={styles.button}>
          <Text style={styles.buttonText}>Log In</Text>
        </TouchableOpacity>
        <Text style={styles.messageText}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 10,
  },
  logo: {
    flex: 3,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',

  },
  logoText: {
    fontSize: 50,
    color: 'white',
    fontFamily: 'Insta',
  },
  title: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold',
  },
  inputs: {
    flex: 2,
    backgroundColor: 'black',
    gap: 20,
    marginVertical: 10,
  },
  input: {
    flex: 5,
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#363636',
    borderRadius: 8,
    padding: 5,
  },
  buttonContainer: {
    flex: 6,
    backgroundColor: 'black',
    gap: 20,
  },
  button: {
    height: '12.5%',
    backgroundColor: '#3B94EE',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  messageText: {
    color: '#AAAAAA',
    fontSize: 16,
  }
});
