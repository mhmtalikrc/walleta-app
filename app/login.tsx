import { View, Text, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { usePersistentUser } from '@/context/PersistentUserContext';
import { router } from 'expo-router';

const Login = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { login } = usePersistentUser();

  const handleLogin = () => {
    login({ name, email, token: 'fake-' + Date.now() }).then(() =>
      router.replace('/(tabs)')
    );
  };

  return (
    <View className="flex-1 bg-blue-900 justify-center px-6">
      <Text className="text-white text-4xl font-bold mb-2">Walleta</Text>
      <Text className="text-blue-300 mb-10">Welcome to your financial wallet.</Text>

      <View className="bg-white rounded-2xl p-6 gap-4">
        <Text className="text-gray-800 text-xl font-semibold">Login</Text>
        <TextInput
          placeholder="Name"
          value={name}
          onChangeText={setName}
          className="border border-gray-200 rounded-xl px-4 py-3 bg-gray-50"
        />
        <TextInput
          placeholder="E-posta"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          className="border border-gray-200 rounded-xl px-4 py-3 bg-gray-50"
        />
        <Pressable
          onPress={handleLogin}
          className="bg-blue-600 rounded-xl py-4 items-center"
        >
          <Text className="text-white font-bold">Login</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Login;