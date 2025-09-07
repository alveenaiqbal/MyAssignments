import React, { useState } from 'react';
import { Box, Button, Center, Input, VStack, Text } from 'native-base';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace('Home');
    } catch (err) {
      setError('Invalid email or password');
      console.error(err.message);
    }
  };

  return (
    <Center flex={1} px="4">
      <Box safeArea p="2" py="8" w="100%" maxW="300">
        <VStack space={3}>
          <Text fontSize="2xl" fontWeight="bold">Login</Text>
          <Input
            placeholder="Email"
            value={email}
            onChangeText={text => setEmail(text)}
            keyboardType="email-address"
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChangeText={text => setPassword(text)}
          />
          {error !== '' && <Text color="red.500">{error}</Text>}
          <Button mt="2" onPress={handleLogin}>Login</Button>
          <Button
            variant="ghost"
            onPress={() => navigation.navigate('Register')}
          >
            Don't have an account? Register
          </Button>
        </VStack>
      </Box>
    </Center>
  );
};

export default LoginScreen;
