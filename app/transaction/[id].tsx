import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useTransaction } from '@/hooks/useTransaction';
import { useUpdateTransaction } from '@/hooks/useUpdateTransaction';
import { useDeleteTransaction } from '@/hooks/useDeleteTransaction';

const TransactionDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: transaction } = useTransaction(id);
  const { mutateAsync: updateTransaction } = useUpdateTransaction();
  const { mutateAsync: deleteTransaction } = useDeleteTransaction();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [amount, setAmount] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (transaction) {
      setTitle(transaction.title);
      setSubtitle(transaction.subtitle);
      setAmount(String(transaction.amount));
    }
  }, [transaction]);

  const handleSave = () => {
    updateTransaction({
      ...transaction!,
      title,
      subtitle,
      amount: Number(amount),
    }).then(() => setEditing(false));
  };

  const handleDelete = () => {
    Alert.alert('Delete', 'Do you want to delete this?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTransaction(id).then(() => router.back()),
      },
    ]);
  };

  return (
    <View className="flex-1 bg-white p-5">
      <View className="flex-row items-center justify-between mb-6 pt-4">
        <Pressable onPress={() => router.back()}>
          <Text className="text-blue-600">‹ Back</Text>
        </Pressable>
        <Text className="text-gray-900 font-bold text-lg">Transaction Details</Text>
        <Pressable onPress={editing ? handleSave : () => setEditing(true)}>
          <Text className="text-blue-600 font-semibold">
            {editing ? 'Save' : 'Edit'}
          </Text>
        </Pressable>
      </View>

      {}
      <View className="items-center mb-8">
        <Text
          className={`text-4xl font-bold ${
            transaction?.type === 'income' ? 'text-green-500' : 'text-gray-900'
          }`}
        >
          {transaction?.type === 'income' ? '+ ' : ''}$
          {transaction?.amount?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
        <Text className="text-gray-400 text-sm mt-1">
          {transaction?.date
            ?.toDate()
            .toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </Text>
      </View>

      <Text className="text-gray-500 text-sm mb-1">Title</Text>
      <TextInput
        editable={editing}
        value={title}
        onChangeText={setTitle}
        className={`border rounded-xl px-4 py-3 mb-4 ${
          editing ? 'border-purple-300 bg-blue-50' : 'border-gray-100 bg-gray-50 text-gray-700'
        }`}
      />

      <Text className="text-gray-500 text-sm mb-1">Description</Text>
      <TextInput
        editable={editing}
        value={subtitle}
        onChangeText={setSubtitle}
        className={`border rounded-xl px-4 py-3 mb-4 ${
          editing ? 'border-blue-300 bg-blue-50' : 'border-gray-100 bg-gray-50 text-gray-700'
        }`}
      />

      <Text className="text-gray-500 text-sm mb-1">Amount</Text>
      <TextInput
        editable={editing}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        className={`border rounded-xl px-4 py-3 mb-6 ${
          editing ? 'border-blue-300 bg-blue-50' : 'border-gray-100 bg-gray-50 text-gray-700'
        }`}
      />

      <Pressable
        onPress={handleDelete}
        className="bg-red-50 border border-red-200 rounded-xl py-4 items-center"
      >
        <Text className="text-red-500 font-semibold">🗑 Delete</Text>
      </Pressable>
    </View>
  );
};

export default TransactionDetail;