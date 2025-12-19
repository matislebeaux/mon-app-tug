import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function TournamentDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Info');

  // Mock data based on ID (In real app, fetch from API)
  const tournament = {
    id,
    title: 'Championnat 2025',
    game: 'FC 25',
    banner: require('@/assets/images/logo.png'), // Placeholder
    date: '15 Mars, 2025',
    time: '10:00 GMT',
    prize: '10.000 XOF',
    entryFee: 'Gratuit',
    format: '1v1',
    platform: 'PS5',
    participants: '32/64',
    description: 'Le plus grand tournoi FC 25 de la saison. Affrontez les meilleurs joueurs de la région et tentez de remporter le cashprize exceptionnel.',
    rules: [
      'Matchs de 6 minutes',
      'Vitesse normale',
      'Équipes clubs uniquement (pas de FUT)',
      'En cas de déconnexion : rejouer le temps restant',
    ]
  };

  const TabButton = ({ title }: { title: string }) => (
    <TouchableOpacity 
      onPress={() => setActiveTab(title)}
      className={`px-4 py-2 mr-2 rounded-full border ${
        activeTab === title 
          ? 'bg-tug-primary border-tug-primary' 
          : 'bg-transparent border-gray-600'
      }`}
    >
      <Text className={`${activeTab === title ? 'text-white font-bold' : 'text-gray-400'}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-tug-dark">
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* Banner Image */}
      <View className="h-64 w-full bg-tug-secondary relative">
        <View className="absolute inset-0 bg-black/40 z-10" />
        {/* Placeholder for banner */}
        <View className="w-full h-full items-center justify-center">
            <Ionicons name="game-controller" size={80} color="#4338ca" />
        </View>
        
        {/* Header Controls */}
        <SafeAreaView className="absolute top-0 left-0 right-0 z-20 flex-row justify-between px-4">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-10 h-10 bg-black/50 rounded-full items-center justify-center backdrop-blur-md"
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity 
            className="w-10 h-10 bg-black/50 rounded-full items-center justify-center backdrop-blur-md"
          >
            <Ionicons name="share-outline" size={24} color="white" />
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Content */}
      <View className="flex-1 bg-tug-dark -mt-6 rounded-t-3xl px-5 pt-6 overflow-hidden">
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* Header Info */}
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1 mr-4">
              <Text className="text-tug-primary font-bold text-sm tracking-wider mb-1">{tournament.game} • {tournament.platform}</Text>
              <Text className="text-white text-2xl font-bold leading-tight">{tournament.title}</Text>
            </View>
            <View className="bg-tug-primary/20 px-3 py-1 rounded-lg border border-tug-primary/50">
              <Text className="text-tug-primary font-bold text-xs">OUVERT</Text>
            </View>
          </View>

          {/* Key Stats Grid */}
          <View className="flex-row flex-wrap bg-tug-input rounded-xl p-4 my-4 border border-tug-inputBorder">
            <View className="w-1/2 mb-4">
              <Text className="text-gray-400 text-xs mb-1">DÉBUT</Text>
              <Text className="text-white font-bold">{tournament.date}</Text>
              <Text className="text-gray-400 text-xs">{tournament.time}</Text>
            </View>
            <View className="w-1/2 mb-4">
              <Text className="text-gray-400 text-xs mb-1">FORMAT</Text>
              <Text className="text-white font-bold">{tournament.format}</Text>
              <Text className="text-gray-400 text-xs">Élimination directe</Text>
            </View>
            <View className="w-1/2">
              <Text className="text-gray-400 text-xs mb-1">PRIX</Text>
              <Text className="text-yellow-500 font-bold text-lg">{tournament.prize}</Text>
            </View>
            <View className="w-1/2">
              <Text className="text-gray-400 text-xs mb-1">JOUEURS</Text>
              <Text className="text-white font-bold">{tournament.participants}</Text>
            </View>
          </View>

          {/* Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            {['Info', 'Règles', 'Participants', 'Arbre'].map(tab => (
              <TabButton key={tab} title={tab} />
            ))}
          </ScrollView>

          {/* Tab Content */}
          {activeTab === 'Info' && (
            <View>
              <Text className="text-white font-bold text-lg mb-2">À propos</Text>
              <Text className="text-gray-400 leading-6 mb-6">
                {tournament.description}
              </Text>
              
              <Text className="text-white font-bold text-lg mb-2">Récompenses</Text>
              <View className="bg-tug-input p-4 rounded-xl border border-tug-inputBorder mb-2">
                <View className="flex-row justify-between items-center mb-2">
                  <View className="flex-row items-center">
                    <Ionicons name="trophy" size={20} color="#FFD700" />
                    <Text className="text-white font-bold ml-2">1ère Place</Text>
                  </View>
                  <Text className="text-yellow-500 font-bold">7.000 XOF</Text>
                </View>
                <View className="w-full h-[1px] bg-gray-700 my-2" />
                <View className="flex-row justify-between items-center">
                  <View className="flex-row items-center">
                    <Ionicons name="medal" size={20} color="#C0C0C0" />
                    <Text className="text-white font-bold ml-2">2ème Place</Text>
                  </View>
                  <Text className="text-gray-300 font-bold">3.000 XOF</Text>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'Règles' && (
            <View>
              <Text className="text-white font-bold text-lg mb-4">Règlement du tournoi</Text>
              {tournament.rules.map((rule, index) => (
                <View key={index} className="flex-row mb-3">
                  <Text className="text-tug-primary mr-2">•</Text>
                  <Text className="text-gray-300 flex-1">{rule}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Add other tabs placeholders if needed */}
        </ScrollView>
      </View>

      {/* Footer Action */}
      <View className="absolute bottom-0 left-0 right-0 bg-tug-dark p-4 border-t border-tug-inputBorder">
        <TouchableOpacity className="bg-tug-primary w-full py-4 rounded-xl items-center shadow-lg shadow-indigo-500/30">
          <Text className="text-white font-bold text-lg uppercase tracking-wider">S'inscrire (Gratuit)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
