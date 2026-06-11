import { View, Text, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { useAddTransaction } from '@/hooks/useAddTransaction';
import { router } from 'expo-router';

const CATEGORIES = ['youtube', 'stripe', 'google-play', 'ovo', 'other'];

const Add = () => {
  const { mutateAsync: addTransaction } = useAddTransaction();
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState('other');

  const handleAdd = () => {
    addTransaction({
      title,
      subtitle,
      amount: Number(amount),
      type,
      category,
    }).then(() => router.back());
  };

  return (
    <View className="flex-1 bg-white p-5">
      <View className="flex-row items-center justify-between mb-6 pt-4">
        <Pressable onPress={() => router.back()}>
          <Text className="text-blue-600">✕ Cancel</Text>
        </Pressable>
        <Text className="text-gray-900 font-bold text-lg">New Transaction</Text>
        <View className="w-14" />
      </View>

      {}
      <View className="flex-row bg-gray-100 rounded-xl p-1 mb-5">
        {(['expense', 'income'] as const).map((t) => (
          <Pressable
            key={t}
            onPress={() => setType(t)}
            className={`flex-1 py-2 rounded-lg items-center ${type === t ? 'bg-white' : ''}`}
          >
            <Text className={type === t ? 'text-blue-600 font-semibold' : 'text-gray-500'}>
              {t === 'income' ? 'Income' : 'Expense'}
            </Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        placeholder="Title (e.g. Youtube)"
        value={title}
        onChangeText={setTitle}
        className="border border-gray-200 rounded-xl px-4 py-3 mb-4 bg-gray-50"
      />
      <TextInput
        placeholder="Description (e.g. Subscription Payment)"
        value={subtitle}
        onChangeText={setSubtitle}
        className="border border-gray-200 rounded-xl px-4 py-3 mb-4 bg-gray-50"
      />
      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        className="border border-gray-200 rounded-xl px-4 py-3 mb-4 bg-gray-50"
      />

      {}
      <Text className="text-gray-600 text-sm mb-2">Category</Text>
      <View className="flex-row flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCategory(c)}
            className={`px-4 py-2 rounded-full border ${
              category === c ? 'bg-blue-600 border-blue-600' : 'border-gray-200'
            }`}
          >
            <Text className={category === c ? 'text-white text-sm' : 'text-gray-600 text-sm'}>
              {c}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={handleAdd}
        className="bg-blue-600 rounded-xl py-4 items-center"
      >
        <Text className="text-white font-bold">Save</Text>
      </Pressable>
    </View>
  );
};

export default Add;