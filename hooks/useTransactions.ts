import { db } from '@/firebaseConfig';
import { useQuery } from '@tanstack/react-query';
import { collection, getDocs, orderBy, query, Timestamp } from 'firebase/firestore';

export type Transaction = {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: Timestamp;
};

export const useTransactions = () => {
  return useQuery({
    queryKey: ['transactions'],
    queryFn: () => {
      const q = query(collection(db, 'transactions'), orderBy('date', 'desc'));
      return getDocs(q).then((snap) =>
        snap.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Transaction, 'id'>),
        }))
      );
    },
  });
};