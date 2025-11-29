import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const interests = [
  { name: 'Learning', icon: 'lightbulb-on-outline', sub: 'Knowledge', selected: true },
  { name: 'Creative', icon: 'palette-outline', sub: 'Creation' },
  { name: 'Social', icon: 'account-group-outline', sub: 'Interaction' },
  { name: 'Exploration', icon: 'compass-rose', sub: 'Discovery', selected: true },
  { name: 'Entertainment', icon: 'gamepad-variant-outline', sub: 'Fun' },
  { name: 'Social Media', icon: 'pound', sub: 'Online' },
];

const InterestSelectionScreen = () => {
  const router = useRouter();
  const [selectedInterests, setSelectedInterests] = useState(interests.filter(i => i.selected).map(i => i.name));

  const toggleInterest = (name: string) => {
    if (selectedInterests.includes(name)) {
      setSelectedInterests(selectedInterests.filter(i => i !== name));
    } else {
      setSelectedInterests([...selectedInterests, name]);
    }
  };

  const handleContinue = () => {
    router.push('/screens/QuestFeedScreen');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose Your Quests</Text>
          <Text style={styles.subtitle}>Select categories to personalize your challenges.</Text>
        </View>
        <ScrollView contentContainerStyle={styles.grid}>
          {interests.map(interest => (
            <TouchableOpacity
              key={interest.name}
              style={[
                styles.interestCard,
                selectedInterests.includes(interest.name) && styles.interestCardSelected,
              ]}
              onPress={() => toggleInterest(interest.name)}
            >
              <MaterialCommunityIcons
                name={interest.icon as any}
                size={40}
                color={selectedInterests.includes(interest.name) ? '#0dccf2' : 'white'}
              />
              <Text style={styles.interestName}>{interest.name}</Text>
              <Text style={styles.interestSub}>{interest.sub}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.footer}>
          <TouchableOpacity style={styles.button} onPress={handleContinue}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#101f22',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: '#9cb5ba',
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  interestCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#142124',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#3b5054',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  interestCardSelected: {
    borderColor: '#0dccf2',
    shadowColor: '#0dccf2',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10,
  },
  interestName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 8,
  },
  interestSub: {
    fontSize: 14,
    color: '#9cb5ba',
  },
  footer: {
    paddingBottom: 32,
  },
  button: {
    height: 48,
    borderRadius: 9999,
    backgroundColor: '#0dccf2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#101f22',
  },
  skipText: {
    color: '#9cb5ba',
    fontSize: 14,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: 16,
  },
});

export default InterestSelectionScreen;
