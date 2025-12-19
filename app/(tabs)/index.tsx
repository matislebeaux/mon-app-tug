import TournamentCard, { Tournament } from '@/components/TournamentCard';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock Data
const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    title: 'Championnat 2025',
    date: '15 Mars, 2025',
    time: '10:00 GMT',
    prize: 'Prix: 10.000 XOF',
    teamsCount: 32,
    maxTeams: 64,
    status: 'upcoming',
    statusText: 'Débuteras dans 5mn 10s',
    // Using logo as placeholder for now, ideally user provides banners
    image: require('@/assets/images/logo.png'), 
  },
  {
    id: '2',
    title: 'Championnat 2025',
    date: '15 Mars, 2025',
    time: '10:00 GMT',
    prize: 'Prix: 10.000 XOF',
    teamsCount: 120,
    maxTeams: 128,
    status: 'ongoing',
    statusText: 'En cours',
    image: require('@/assets/images/logo.png'),
  },
  {
    id: '3',
    title: 'Championnat 2025',
    date: '15 Mars, 2025',
    time: '10:00 GMT',
    prize: 'Prix: 10.000 XOF',
    teamsCount: 128,
    maxTeams: 128,
    status: 'completed',
    statusText: 'Terminer',
    image: require('@/assets/images/logo.png'),
  },
];

export default function TournamentListScreen() {
  const [activeTab, setActiveTab] = useState<'Solo' | 'Squad'>('Solo');
  const [activeFilter, setActiveFilter] = useState('Recent');

  const handleTournamentPress = (id: string) => {
    router.push(`/tournament/${id}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-tug-dark" edges={['top']}>
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-3">
        <TouchableOpacity className="p-2 bg-tug-input rounded-full">
          <Ionicons name="menu" size={24} color="white" />
        </TouchableOpacity>
        
        {/* Avatar Placeholder */}
        <TouchableOpacity className="w-10 h-10 rounded-full bg-gray-500 overflow-hidden border-2 border-white">
             {/* <Image source={{ uri: '...' }} className="w-full h-full" /> */}
             <View className="w-full h-full items-center justify-center bg-gray-400">
               <Ionicons name="person" size={20} color="white" />
             </View>
        </TouchableOpacity>
      </View>

      {/* Solo / Squad Tabs */}
      <View className="flex-row px-4 mt-2 mb-6">
        <View className="flex-1 flex-row bg-tug-input rounded-full p-1 border border-tug-inputBorder">
          <TouchableOpacity 
            className={`flex-1 py-2 rounded-full items-center ${activeTab === 'Solo' ? 'bg-yellow-500' : 'bg-transparent'}`}
            onPress={() => setActiveTab('Solo')}
          >
            <Text className={`font-bold ${activeTab === 'Solo' ? 'text-black' : 'text-gray-400'}`}>Solo</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className={`flex-1 py-2 rounded-full items-center ${activeTab === 'Squad' ? 'bg-yellow-500' : 'bg-transparent'}`}
            onPress={() => setActiveTab('Squad')}
          >
            <Text className={`font-bold ${activeTab === 'Squad' ? 'text-black' : 'text-gray-400'}`}>Squad</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Filters */}
      <View className="flex-row px-4 mb-4 space-x-3">
        {['Recent', 'Date', 'Type'].map((filter) => (
          <TouchableOpacity 
            key={filter}
            onPress={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-lg border ${
              activeFilter === filter 
                ? 'bg-tug-primary border-tug-primary' 
                : 'bg-tug-input border-tug-inputBorder'
            }`}
          >
            <Text className={`text-xs ${activeFilter === filter ? 'text-white font-bold' : 'text-gray-400'}`}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text className="text-gray-400 px-4 mb-2 text-xs uppercase tracking-widest">
        Liste des tournois à venir
      </Text>

      {/* List */}
      <FlatList
        data={MOCK_TOURNAMENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="px-4">
            <TournamentCard 
              tournament={item} 
              onPress={() => handleTournamentPress(item.id)} 
            />
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
