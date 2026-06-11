import { View, Text, Pressable } from 'react-native';
import { usePersistentUser } from '@/context/PersistentUserContext';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user, logoff } = usePersistentUser();

  const handleLogoff = () => {
    logoff().then(() => router.replace('/login'));
  };

  return (
    <View className="flex-1 bg-gray-50 items-center justify-center px-6">
      <View className="w-20 h-20 rounded-full bg-blue-400 items-center justify-center mb-4">
        <Text className="text-white text-3xl font-bold">
          {user?.name?.[0]?.toUpperCase()}
        </Text>
      </View>
      <Text className="text-gray-900 text-xl font-bold">{user?.name}</Text>
      <Text className="text-gray-400 mb-8">{user?.email}</Text>
      <Pressable onPress={handleLogoff} className="bg-red-500 rounded-xl px-10 py-4">
        <Text className="text-white font-bold">Log out</Text>
      </Pressable>
    </View>
  );
}