import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function RegisterScreen() {
  const router = useRouter();
  const [pseudo, setPseudo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [region, setRegion] = useState('');

  const handleRegister = () => {
    // TODO: Implement registration
    console.log('Register with:', pseudo, region);
    router.replace('/(tabs)');
  };

  return (
    <View className="flex-1 bg-tug-gray">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Background Layer with Curve */}
         <View 
            className="bg-tug-dark items-center pt-16 z-10 absolute top-0 left-0 right-0"
            style={{ 
              height: height * 0.85, 
              borderBottomLeftRadius: width * 0.5, 
              borderBottomRightRadius: width * 0.5, 
            }}
          />

        {/* Content Layer */}
        <View className="flex-1 z-20 pb-10">
            <View className="items-center pt-12 mb-6">
                <Image 
                source={require('@/assets/images/logo.png')} 
                className="w-32 h-32" 
                resizeMode="contain"
                />
            </View>

            <View className="w-full px-8 space-y-4">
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

                <View>
                <Text className="text-gray-400 mb-2 text-base font-medium">Confirmer mot de passe</Text>
                <TextInput 
                    className="bg-tug-input text-white rounded-lg p-4 border border-tug-inputBorder"
                    placeholder="************"
                    placeholderTextColor="#9CA3AF"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />
                </View>

                <View>
                <Text className="text-gray-400 mb-2 text-base font-medium">Région</Text>
                <TextInput 
                    className="bg-tug-input text-white rounded-lg p-4 border border-tug-inputBorder"
                    placeholder="Dakar"
                    placeholderTextColor="#9CA3AF"
                    value={region}
                    onChangeText={setRegion}
                />
                </View>
            </View>

            {/* Bottom Button Section */}
            <View className="items-center mt-10">
                <TouchableOpacity 
                    className="bg-tug-secondary w-4/5 p-4 rounded-xl items-center shadow-lg shadow-black/30"
                    onPress={handleRegister}
                >
                    <Text className="text-white font-bold text-xl uppercase tracking-widest">S'INSCRIRE</Text>
                </TouchableOpacity>

                <View className="flex-row justify-center mt-6">
                    {/* Assuming the text color needs to be visible on the gray background, but the gray background is small. */}
                    {/* Wait, the background is mostly dark blue because of the huge curve. The button sits on the gray part? */}
                    {/* In the screenshot, the button is at the bottom. The curve ends above the button? Or the button is inside the dark area? */}
                    {/* Looking at Screenshot 2: The button is in the GRAY area. */}
                    {/* My curve goes down to 85% of height. That leaves 15% for gray. */}
                    {/* If the content is long (register), it might overlap. */}
                    {/* For register, I should probably push the button further down or adjust the curve height if content is long. */}
                </View>
            </View>
        </View>
      </ScrollView>
    </View>
  );
}
