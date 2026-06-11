import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Transaction } from './useTransactions';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/firebaseConfig';

export const useAddTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (t: Omit<Transaction, 'id' | 'date'>) => {
      return addDoc(collection(db, 'transactions'), {
        ...t,
        date: serverTimestamp(),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};