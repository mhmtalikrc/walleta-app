import { Text, FlatList, View, ScrollView, Pressable } from 'react-native';
import { usePersistentUser } from '@/context/PersistentUserContext';
import { useTransactions } from '@/hooks/useTransactions';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const QUICK_ACTIONS = [
  { label: 'Transfer', icon: 'arrow-up' },
  { label: 'Withdraw', icon: 'arrow-down' },
  { label: 'Invest', icon: 'stats-chart' },
  { label: 'Top up', icon: 'wallet' },
] as const;

const CATEGORY_COLORS: Record<string, string> = {
  youtube: 'bg-red-500',
  stripe: 'bg-blue-500',
  'google-play': 'bg-green-500',
  ovo: 'bg-orange-500',
  other: 'bg-purple-500',
};

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  youtube: 'logo-youtube',
  stripe: 'card',
  'google-play': 'logo-google-playstore',
  ovo: 'wallet',
  other: 'cash',
};

const CATEGORY_LETTERS: Record<string, string> = {
  youtube: '▶',
  stripe: 'S',
  'google-play': '▶',
  ovo: 'O',
  other: '$',
};

export default function HomeScreen() {
  const { user } = usePersistentUser();
  const { data: transactions } = useTransactions();

  const balance =
    transactions?.reduce(
      (acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount),
      0
    ) ?? 0;

  return (
    <View className="flex-1 bg-gray-50">
      {}
      <View className="bg-blue-900 pt-14 pb-20 px-5">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <View className="w-11 h-11 rounded-full bg-blue-400 items-center justify-center">
              <Text className="text-white font-bold text-lg">
                {user?.name?.[0]?.toUpperCase()}
              </Text>
            </View>
            <View>
              <Text className="text-white font-bold text-base">
                Hello {user?.name}!
              </Text>
              <Text className="text-white text-xs">Welcome Back</Text>
            </View>
          </View>
          <View>
            <Ionicons name="notifications-outline" size={24} color="white" />
            <View className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full" />
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 -mt-14">
        {}
        <View className="mx-4 bg-white rounded-2xl p-5 shadow mb-4">
          <Text className="text-gray-400 text-xs uppercase tracking-widest mb-1">
            Your Balance
          </Text>
          <Text className="text-gray-900 text-3xl font-bold mb-5">
            ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          <View className="flex-row justify-around">
            {QUICK_ACTIONS.map((action) => (
              <Pressable key={action.label} className="items-center gap-2">
                <View className="w-12 h-12 bg-blue-600 rounded-full items-center justify-center">
                  <Ionicons name={action.icon} size={20} color="white" />
                </View>
                <Text className="text-gray-500 text-xs">{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {}
        <Pressable className="mx-4 bg-blue-100 rounded-2xl p-4 flex-row items-center mb-6">
          <Text className="text-2xl mr-3">💡</Text>
          <Text className="flex-1 text-blue-900 text-sm">
            Let's check your{' '}
            <Text className="font-bold">Financial Insight</Text> for the month of June!
          </Text>
          <Ionicons name="chevron-forward" size={18} color="#7c3aed" />
        </Pressable>

        {}
        <View className="mx-4 bg-white rounded-2xl overflow-hidden shadow mb-8">
          <Text className="text-gray-900 font-bold text-base px-4 pt-4 pb-2">
            Recent Transactions
          </Text>
          <FlatList
            data={transactions}
            keyExtractor={(t) => t.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View className="h-px bg-gray-100 mx-4" />}
            renderItem={({ item: t }) => {
              const color = CATEGORY_COLORS[t.category] ?? 'bg-blue-500';
              const letter = CATEGORY_LETTERS[t.category] ?? '$';
              const date = t.date
                ?.toDate()
                .toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
              return (
                <Pressable
                  onPress={() => router.push(`/transaction/${t.id}`)}
                  className="flex-row items-center px-4 py-3"
                >
                  <View
                    className={`w-11 h-11 rounded-full ${color} items-center justify-center mr-3`}
                  >
                    <Ionicons
                      name={
                      t.category === 'youtube'
                      ? 'logo-youtube'
                      : t.category === 'google-play'
                      ? 'logo-google-playstore'
                      : t.category === 'ovo'
                      ? 'wallet'
                      : t.category === 'stripe'
                      ? 'card'
                      : 'cash'
                      }
                      size={22}
                      color="white"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-900 font-semibold text-sm">{t.title}</Text>
                    <Text className="text-gray-400 text-xs">{t.subtitle}</Text>
                  </View>
                  <View className="items-end">
                    <Text
                      className={
                        t.type === 'income'
                          ? 'text-green-500 font-semibold text-sm'
                          : 'text-gray-900 font-semibold text-sm'
                      }
                    >
                      {t.type === 'income' ? '+ ' : ''}$
                      {t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </Text>
                    <Text className="text-gray-400 text-xs">{date}</Text>
                  </View>
                </Pressable>
              );
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}