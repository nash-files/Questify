import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const LeaderboardPost = () => {
  return (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <Image
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO0MLF4Km3I9GP7e2b762jeuAXycADbuDW1SHBMPSCDWrrGubwMfT-uXaow4jkxOb0Lq731WCHp_1hmeaw-7tZgqqCaR_fkxjPV1KSHGgpdaKtxaMuphfrZxmtobpH_AKC_W8hDpd-J-Qp0A3gL_2Kw6YWpQ0wJJ73_u7CvZBgMi5FWAzL8kYSSKoNikZrQJLB9DhTirY37fdl9c0hL7uo5t6MUmMfO7-E7KmRmw4KgrzWmyFopQTKucWXPn7Iu4Jp2rSt5JUc4A' }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.username}>Kenji</Text>
          <Text style={styles.postTime}>1 day ago</Text>
        </View>
      </View>
      <View style={styles.leaderboardContainer}>
        <View>
          <Text style={styles.leaderboardTitle}>Weekly Leaderboard</Text>
          <Text style={styles.leaderboardText}>Reached a new rank!</Text>
        </View>
        <View style={styles.rankContainer}>
          <Text style={styles.rank}>#5</Text>
        </View>
      </View>
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="heart-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>208</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="comment-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>12</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="share-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>2</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  postContainer: {
    backgroundColor: '#1a2c30',
    borderRadius: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.2)',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#F43F5E',
  },
  username: {
    color: 'white',
    fontWeight: 'bold',
  },
  postTime: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
  },
  leaderboardContainer: {
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
    borderRadius: 16,
    margin: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leaderboardTitle: {
    color: '#F43F5E',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  leaderboardText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  rankContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: '#F43F5E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rank: {
    color: '#F43F5E',
    fontSize: 24,
    fontWeight: 'bold',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  actionText: {
    color: 'rgba(255, 255, 255, 0.6)',
    marginLeft: 4,
  },
});

export default LeaderboardPost;
