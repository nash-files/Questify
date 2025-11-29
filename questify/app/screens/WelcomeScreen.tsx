import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

const WelcomeScreen = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/screens/InterestSelectionScreen');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.background}>
          <View style={[styles.blurCircle, styles.blurCircle1]} />
          <View style={[styles.blurCircle, styles.blurCircle2]} />
          <View style={[styles.blurCircle, styles.blurCircle3]} />
        </View>
        <View style={styles.header}>
          <Text style={styles.logoText}>Questify</Text>
        </View>
        <View style={styles.mainContent}>
          <Text style={styles.title}>Your World, Your Quest</Text>
          <Text style={styles.subtitle}>Discover, create, and conquer challenges</Text>
        </View>
        <View style={styles.footer}>
          <TouchableOpacity style={[styles.button, styles.glowEffect]} onPress={handleGetStarted}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.loginText}>I already have an account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1d131f',
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  blurCircle: {
    position: 'absolute',
    borderRadius: 9999,
  },
  blurCircle1: {
    width: '50%',
    height: '50%',
    top: '-25%',
    left: '-25%',
    backgroundColor: 'rgba(51, 13, 242, 0.3)',
  },
  blurCircle2: {
    width: '66.67%',
    height: '66.67%',
    bottom: '-25%',
    right: '-25%',
    backgroundColor: 'rgba(245, 40, 145, 0.2)',
  },
  blurCircle3: {
    width: '33.33%',
    height: '33.33%',
    bottom: '25%',
    left: '25%',
    backgroundColor: 'rgba(52, 211, 235, 0.2)',
  },
  header: {
    paddingTop: 32,
    paddingBottom: 16,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: -0.5,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    lineHeight: 52,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 16,
    textAlign: 'center',
  },
  footer: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    paddingBottom: 32,
  },
  button: {
    height: 56,
    borderRadius: 9999,
    backgroundColor: '#3f124a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  glowEffect: {
    shadowColor: 'rgba(51, 13, 242, 0.5)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  loginText: {
    color: '#9a90cb',
    fontSize: 14,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default WelcomeScreen;
