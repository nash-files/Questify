import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const BadgeUnlockPost = () => {
  return (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <Image
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfpDPjK41_IXyIt-xjFa7A_rtxOv7D9XMsKDXWTDQxQsdQEOTYGiGuSKAjBOL_Dkkoww8kGtVbNsI4wR3oqLXwzMVx3ezK5SVnU1bktqMj1gBzPVXUvml6sINYU2cZuX2gDr_Pw4_r0IXLGHSs51kMOk14sWKZ27HdmdPGqjjIYIDnWm-w8pOv2-tgiEpXbM9uli3MeRfospGzwkim3ZA2qCLHnZYtvRiUKP54LP2tt9u9DOjlMVQ374CtgY2mMC3ZWjAN5UGn8w' }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.username}>Jasmine</Text>
          <Text style={styles.postTime}>5 hours ago</Text>
        </View>
      </View>
      <Text style={styles.postText}>100 scans, let's go! So excited to have earned this shiny new badge. What should I scan next?</Text>
      <View style={styles.badgeContainer}>
        <View style={styles.badgeIconContainer}>
          <MaterialCommunityIcons name="camera-outline" size={50} color="white" />
        </View>
        <Text style={styles.badgeUnlock}>New Badge Unlocked!</Text>
        <Text style={styles.badgeName}>Scanner Pro</Text>
      </View>
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="heart-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>543</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="comment-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>21</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="share-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>4</Text>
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
    borderColor: 'rgba(168, 85, 247, 0.2)',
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
    borderColor: '#A855F7',
  },
  username: {
    color: 'white',
    fontWeight: 'bold',
  },
  postTime: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
  },
  postText: {
    color: 'rgba(255, 255, 255, 0.8)',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  badgeContainer: {
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    borderRadius: 16,
    margin: 12,
    padding: 16,
    alignItems: 'center',
  },
  badgeIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#A855F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeUnlock: {
    color: '#A855F7',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  badgeName: {
    color: 'white',
    fontSize: 22,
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

export default BadgeUnlockPost;
