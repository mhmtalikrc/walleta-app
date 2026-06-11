import { db } from '@/firebaseConfig';
import { useQuery } from '@tanstack/react-query';
import { doc, getDoc } from 'firebase/firestore';
import { Transaction } from './useTransactions';

export const useTransaction = (id: string) => {
  return useQuery({
    queryKey: ['transactions', id],
    queryFn: () =>
      getDoc(doc(db, 'transactions', id)).then((snap) => {
        if (!snap.exists()) throw new Error('Transaction bulunamadı');
        return {
          id: snap.id,
          ...(snap.data() as Omit<Transaction, 'id'>),
        };
      }),
  });
};