import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const handleLogout = () => {
    // Implement logout logic here
    router.replace('/(auth)/login');
  };

  const MenuOption = ({ icon, title, subtitle, onPress, isDestructive = false }: any) => (
    <TouchableOpacity 
      onPress={onPress}
      className="flex-row items-center justify-between bg-tug-input p-4 rounded-xl mb-3 border border-tug-inputBorder"
    >
      <View className="flex-row items-center space-x-4">
        <View className={`w-10 h-10 rounded-full items-center justify-center ${isDestructive ? 'bg-red-500/20' : 'bg-tug-primary/20'}`}>
          <Ionicons name={icon} size={20} color={isDestructive ? '#ef4444' : '#4338ca'} />
        </View>
        <View>
          <Text className={`font-bold text-base ${isDestructive ? 'text-red-500' : 'text-white'}`}>
            {title}
          </Text>
          {subtitle && <Text className="text-gray-400 text-xs">{subtitle}</Text>}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#6b7280" />
    </TouchableOpacity>
  );

  const StatBox = ({ value, label }: any) => (
    <View className="items-center flex-1">
      <Text className="text-white font-bold text-xl">{value}</Text>
      <Text className="text-gray-400 text-xs uppercase">{label}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-tug-dark" edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View className="px-4 py-3 flex-row justify-between items-center">
          <Text className="text-white text-2xl font-bold">Mon Profil</Text>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* User Card */}
        <View className="items-center mt-6 mb-8">
          <View className="relative">
            <View className="w-28 h-28 rounded-full bg-tug-input border-4 border-tug-primary items-center justify-center overflow-hidden">
               <Ionicons name="person" size={60} color="#6b7280" />
               {/* <Image source={{ uri: '...' }} className="w-full h-full" /> */}
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 bg-tug-primary p-2 rounded-full border-2 border-tug-dark">
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>
          
          <Text className="text-white text-2xl font-bold mt-4">Joker</Text>
          <Text className="text-gray-400">Dakar, Sénégal</Text>
          
          <TouchableOpacity className="mt-4 px-6 py-2 bg-tug-input rounded-full border border-tug-inputBorder">
            <Text className="text-white font-bold text-sm">Modifier le profil</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View className="flex-row justify-between px-4 py-6 bg-tug-input mx-4 rounded-2xl border border-tug-inputBorder mb-8">
          <StatBox value="142" label="Tournois" />
          <View className="w-[1px] bg-tug-inputBorder" />
          <StatBox value="89" label="Victoires" />
          <View className="w-[1px] bg-tug-inputBorder" />
          <StatBox value="1.5M" label="Gains (XOF)" />
        </View>

        {/* Menu */}
        <View className="px-4">
          <Text className="text-gray-400 text-xs uppercase tracking-widest mb-4 px-2">Compte</Text>
          
          <MenuOption 
            icon="wallet-outline" 
            title="Mon Portefeuille" 
            subtitle="Solde: 25.000 XOF" 
            onPress={() => {}} 
          />
          <MenuOption 
            icon="time-outline" 
            title="Historique" 
            subtitle="Vos derniers matchs" 
            onPress={() => {}} 
          />
          <MenuOption 
            icon="trophy-outline" 
            title="Mes Tournois" 
            subtitle="Inscriptions en cours" 
            onPress={() => {}} 
          />
          
          <Text className="text-gray-400 text-xs uppercase tracking-widest mt-4 mb-4 px-2">Autres</Text>
          
          <MenuOption 
            icon="help-circle-outline" 
            title="Aide & Support" 
            onPress={() => {}} 
          />
          <MenuOption 
            icon="log-out-outline" 
            title="Déconnexion" 
            isDestructive 
            onPress={handleLogout} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
