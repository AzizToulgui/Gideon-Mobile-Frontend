import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuthContext } from '@/context/AuthContext';
import { Colors } from '@/constants/theme';

export default function Index() {
  const { token, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.void ?? '#070d1f', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color="#00DBE9" size="large" />
      </View>
    );
  }

  return <Redirect href={token ? '/(tabs)' : '/(auth)/login'} />;
}
