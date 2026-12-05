// Categories and visual metadata

export const CATEGORIES = [
  {
    id: 'food',
    name: 'Food & Dining',
    icon: 'Utensils',
    color: '#F59E0B', // Amber
    bgColor: 'bg-amber-500/10 dark:bg-amber-500/20',
    textColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'need', // groceries vs restaurants can vary
    description: 'Groceries, restaurants, cafes, food delivery',
  },
  {
    id: 'shopping',
    name: 'Shopping',
    icon: 'ShoppingBag',
    color: '#EC4899', // Pink
    bgColor: 'bg-pink-500/10 dark:bg-pink-500/20',
    textColor: 'text-pink-600 dark:text-pink-400',
    borderColor: 'border-pink-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'want',
    description: 'Clothing, gadgets, accessories, personal goods',
  },
  {
    id: 'travel',
    name: 'Travel & Commute',
    icon: 'Car',
    color: '#3B82F6', // Blue
    bgColor: 'bg-blue-500/10 dark:bg-blue-500/20',
    textColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'need',
    description: 'Metro, fuel, cabs, flight tickets, bus passes',
  },
  {
    id: 'education',
    name: 'Education & Books',
    icon: 'GraduationCap',
    color: '#8B5CF6', // Lavender/Purple
    bgColor: 'bg-purple-500/10 dark:bg-purple-500/20',
    textColor: 'text-purple-600 dark:text-purple-400',
    borderColor: 'border-purple-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'need',
    description: 'Courses, books, subscriptions, tuition, skill development',
  },
  {
    id: 'bills',
    name: 'Bills & Utilities',
    icon: 'Receipt',
    color: '#EF4444', // Red
    bgColor: 'bg-rose-500/10 dark:bg-rose-500/20',
    textColor: 'text-rose-600 dark:text-rose-400',
    borderColor: 'border-rose-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'need',
    description: 'Electricity, rent, Wi-Fi, phone bills, maintenance',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    icon: 'Film',
    color: '#A855F7', // Violet
    bgColor: 'bg-violet-500/10 dark:bg-violet-500/20',
    textColor: 'text-violet-600 dark:text-violet-400',
    borderColor: 'border-violet-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'want',
    description: 'Movies, streaming, concerts, gaming, outings',
  },
  {
    id: 'health',
    name: 'Health & Wellness',
    icon: 'HeartPulse',
    color: '#10B981', // Green
    bgColor: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'need',
    description: 'Medicines, gym membership, doctor visits, insurance',
  },
  {
    id: 'investments',
    name: 'Investments & Savings',
    icon: 'TrendingUp',
    color: '#14B8A6', // Teal
    bgColor: 'bg-teal-500/10 dark:bg-teal-500/20',
    textColor: 'text-teal-600 dark:text-teal-400',
    borderColor: 'border-teal-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'need',
    description: 'Mutual funds, SIPs, stocks, recurring deposits',
  },
  {
    id: 'salary',
    name: 'Salary & Incomes',
    icon: 'Wallet',
    color: '#059669', // Dark Green
    bgColor: 'bg-green-500/10 dark:bg-green-500/20',
    textColor: 'text-green-600 dark:text-green-400',
    borderColor: 'border-green-500/30',
    defaultType: 'income',
    defaultNeedWant: 'need',
    description: 'Monthly salary, client invoices, freelance, dividends',
  },
  {
    id: 'other',
    name: 'Miscellaneous',
    icon: 'MoreHorizontal',
    color: '#6B7280', // Gray
    bgColor: 'bg-gray-500/10 dark:bg-gray-500/20',
    textColor: 'text-gray-600 dark:text-gray-400',
    borderColor: 'border-gray-500/30',
    defaultType: 'expense',
    defaultNeedWant: 'want',
    description: 'Gifts, donations, unexpected expenses',
  }
];

export function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}
