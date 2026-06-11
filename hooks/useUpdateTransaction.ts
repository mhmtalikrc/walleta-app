import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Transaction } from './useTransactions';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '@/firebaseConfig';

export const useUpdateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (t: Transaction) => {
      return updateDoc(doc(db, 'transactions', t.id), {
        ...t,
        updatedAt: serverTimestamp(),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};