import { View, Text, Image, TouchableOpacity } from 'react-native';

export interface Tournament {
  id: string;
  title: string;
  date: string;
  time: string;
  prize: string;
  teamsCount: number;
  maxTeams: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  statusText: string;
  image: any; // Using require() returns a number/object
}

interface TournamentCardProps {
  tournament: Tournament;
  onPress: () => void;
}

export default function TournamentCard({ tournament, onPress }: TournamentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing': return 'bg-red-600';
      case 'upcoming': return 'bg-green-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <View className="mb-6 rounded-xl overflow-hidden bg-tug-input border border-tug-inputBorder shadow-lg">
      {/* Banner Image */}
      <View className="h-40 w-full relative">
        <Image 
          source={tournament.image} 
          className="w-full h-full" 
          resizeMode="cover"
        />
        {/* Overlay gradient could be added here */}
      </View>

      {/* Content */}
      <View className="p-4">
        <Text className="text-white text-xl font-bold mb-1">{tournament.title}</Text>
        <Text className="text-gray-400 text-sm mb-3">{tournament.date} • {tournament.time}</Text>

        {/* Stats Row */}
        <View className="flex-row justify-between items-center mb-4">
          <View className="bg-tug-dark px-3 py-1 rounded-full border border-tug-inputBorder">
            <Text className="text-tug-primary font-bold text-xs">{tournament.prize}</Text>
          </View>
          <Text className="text-gray-400 text-xs">
            {tournament.teamsCount} / {tournament.maxTeams} Équipes
          </Text>
        </View>

        {/* Action Button */}
        <TouchableOpacity 
          onPress={onPress}
          className={`py-3 rounded-lg items-center ${
            tournament.status === 'ongoing' ? 'bg-red-600' : 
            tournament.status === 'upcoming' ? 'bg-blue-600' : 'bg-gray-600'
          }`}
        >
          <Text className="text-white font-bold uppercase text-sm">
            {tournament.statusText}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
