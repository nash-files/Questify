import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import BottomNavBar from '../components/BottomNavBar';
import QuestCompletionPost from '../components/QuestCompletionPost';
import BadgeUnlockPost from '../components/BadgeUnlockPost';
import LeaderboardPost from '../components/LeaderboardPost';

const SocialFeedScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Social Feed</Text>
        </View>
        <ScrollView contentContainerStyle={styles.feed}>
          <QuestCompletionPost />
          <BadgeUnlockPost />
          <LeaderboardPost />
        </ScrollView>
        <BottomNavBar />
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
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  feed: {
    padding: 8,
  },
});

export default SocialFeedScreen;
