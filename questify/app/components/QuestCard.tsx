import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const QuestCard = ({ quest }: { quest: any }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.tagContainer}>
          <Text style={styles.tag}>{quest.category}</Text>
        </View>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar} />
          <View style={[styles.progressBar, styles.progressBarInactive]} />
          <View style={[styles.progressBar, styles.progressBarInactive]} />
        </View>
      </View>
      <Text style={styles.title}>{quest.title}</Text>
      <Text style={styles.description}>{quest.description}</Text>
      <View style={styles.rewardsContainer}>
        <Text style={styles.reward}>⚡️ {quest.xp_reward} XP</Text>
        <Text style={styles.reward}>🪙 {quest.coin_reward} Coins</Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Start Quest</Text>
      </TouchableOpacity>
      <View style={styles.paginationContainer}>
        <View style={styles.paginationDot} />
        <View style={[styles.paginationDot, styles.paginationDotInactive]} />
        <View style={[styles.paginationDot, styles.paginationDotInactive]} />
        <View style={[styles.paginationDot, styles.paginationDotInactive]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    width: 360, // Set a fixed width for the card
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tagContainer: {
    backgroundColor: 'rgba(13, 204, 242, 0.2)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tag: {
    color: '#0dccf2',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressContainer: {
    flexDirection: 'row',
  },
  progressBar: {
    width: 16,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0dccf2',
    marginHorizontal: 2,
  },
  progressBarInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  rewardsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  reward: {
    fontSize: 14,
    color: 'white',
    marginLeft: 16,
  },
  button: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#0dccf2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#101f22',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  paginationDot: {
    width: 24,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0dccf2',
    marginHorizontal: 2,
  },
  paginationDotInactive: {
    width: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
});

export default QuestCard;
