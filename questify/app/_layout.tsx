import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AuthProvider, useAuth } from './context/AuthContext';

import { useColorScheme } from '@/hooks/use-color-scheme';

const AppLayout = () => {
  const { session, loading } = useAuth();
  const colorScheme = useColorScheme();

  if (loading) {
    return null; // Or a loading spinner
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {session ? (
          <>
            <Stack.Screen name="screens/WelcomeScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/InterestSelectionScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/QuestFeedScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/QuestMapScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/CameraScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/SocialFeedScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/ProfileScreen" options={{ headerShown: false }} />
          </>
        ) : (
          <>
            <Stack.Screen name="screens/SignInScreen" options={{ headerShown: false }} />
            <Stack.Screen name="screens/SignUpScreen" options={{ headerShown: false }} />
          </>
        )}
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppLayout />
    </AuthProvider>
  );
}
