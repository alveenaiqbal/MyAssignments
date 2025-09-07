import React, { useState } from 'react';
import { Box, Button, Center, Input, VStack, Text } from 'native-base';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace('Home');
    } catch (err) {
      setError('Could not register. Try again.');
      console.error(err.message);
    }
  };

  return (
    <Center flex={1} px="4">
      <Box safeArea p="2" py="8" w="100%" maxW="300">
        <VStack space={3}>
          <Text fontSize="2xl" fontWeight="bold">Register</Text>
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
          <Button mt="2" onPress={handleRegister}>Register</Button>
          <Button
            variant="ghost"
            onPress={() => navigation.navigate('Login')}
          >
            Already have an account? Login
          </Button>
        </VStack>
      </Box>
    </Center>
  );
};

export default RegisterScreen;
