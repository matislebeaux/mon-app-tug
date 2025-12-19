import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const router = useRouter();
  const [pseudo, setPseudo] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // TODO: Implement authentication
    router.replace('/(tabs)');
  };

  return (
    <View className="flex-1 bg-tug-gray">
      {/* Top Section (Dark with Curve) */}
      {/* Increased height and border radius to simulate the deep curve from Figma */}
      <View 
        className="bg-tug-dark items-center pt-16 z-10 absolute top-0 left-0 right-0"
        style={{ 
          height: height * 0.85, 
          borderBottomLeftRadius: width * 0.5, // Large curve
          borderBottomRightRadius: width * 0.5, // Large curve
          transform: [{ scaleX: 1.5 }] // Stretch horizontally to flatten the curve slightly at the bottom if needed, but simple radius is safer first. 
          // Let's stick to standard radius without scale first to avoid layout distortion of children.
          // Actually, if we scale the container, children scale too. Better to use a separate background view or just huge radius.
        }}
      >
        {/* We need to counter-scale or just not scale. Let's try huge radius first. */}
      </View>

      {/* Content Container (Overlaying the background) */}
      <View className="flex-1 z-20">
        
        {/* Header & Form Section */}
        <View style={{ height: height * 0.85 }} className="items-center pt-16 px-8">
            <View className="items-center mb-10">
              <Image 
                source={require('@/assets/images/logo.png')} 
                className="w-32 h-32" 
                resizeMode="contain"
              />
            </View>

            <View className="w-full space-y-5">
              <View>
                <Text className="text-gray-400 mb-2 text-base font-medium">Pseudo</Text>
                <TextInput 
                  className="bg-tug-input text-white rounded-lg p-4 border border-tug-inputBorder"
                  placeholder="Joker"
                  placeholderTextColor="#9CA3AF"
                  value={pseudo}
                  onChangeText={setPseudo}
                  autoCapitalize="none"
                />
              </View>

              <View>
                <Text className="text-gray-400 mb-2 text-base font-medium">Mot de passe</Text>
                <TextInput 
                  className="bg-tug-input text-white rounded-lg p-4 border border-tug-inputBorder"
                  placeholder="************"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              <TouchableOpacity className="items-start mt-2">
                <Text className="text-gray-400 text-sm">Mot de passe oublié ?</Text>
              </TouchableOpacity>
            </View>
        </View>

        {/* Bottom Section (Button) */}
        <View className="flex-1 justify-end pb-12 items-center">
          <TouchableOpacity 
            className="bg-tug-secondary w-4/5 p-4 rounded-xl items-center shadow-lg shadow-black/30"
            onPress={handleLogin}
          >
            <Text className="text-white font-bold text-xl uppercase tracking-widest">CONNEXION</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}
