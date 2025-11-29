import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Image, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import BottomNavBar from '../components/BottomNavBar';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabase';

const badges = [
  { name: 'First Scan', icon: 'camera-outline' },
  { name: '10 Quests', icon: 'check-decagram-outline' },
  { name: 'Social Sharer', icon: 'share-variant-outline' },
  { name: 'Team Player', icon: 'account-group-outline' },
  { name: 'Explorer', icon: 'lock-outline' },
];

const scanLog = [
  { name: 'Laptop', date: 'May 15, 2024', xp: 150, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiMd1qxASBL2L5JdfK8pD7Tjw7HlH6e9r041S9-wBhJT8q7usam39XwuICG7MUd8b4OGh4_ctgqZZIB6SL2UGZkGwqafZHuJP3aKNBRjVs-WME2DLldNoY8N9VxP1Zq01kC-yaNfHRfQ6WHV-GU1VBN4oSDk0rEZN8NBv4jTXjLw8m4mkMnfwFHEahSWiGd4TZ6HkrRadVLX7TBkrJ2_y39rZXLGB_STHb5agySnMa92-G3j0-UzTfdrazssKpp4KLcx2cAOBedg' },
  { name: 'Coffee Mug', date: 'May 14, 2024', xp: 50, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7P4N3l3iqgB-mq5I5YHB-YTKOLi6TOXsYiHY8PeE2qjSgbMKGSEc-39kEHawyI6nYCkqIhrZ0ZNpSPtKttSoHRfO3iv6narQIEmAoIO-nX6nmtoTBuTbUGgfHclzf9IC1vOBc69XVUr0y81lfC9gK_wRMmyncO8pv_M72aVZNMtQxhqVNSUDhDHzaszzDXdVLfVyWQt2baU4_knD6i2OOTGbRkBlw3TJ7Udt4xdZYJcFRLPNUPreCmvyQcyMqS48Q9LcvQtdB3Q' },
  { name: 'Bicycle', date: 'May 12, 2024', xp: 200, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaZIz_uVD3L1gF4CCdg2uhEo_TV37C4HWGBVUf2oiiA_qc5fTCLfBv-J2MvcwMKl9Zf7mtywO1jrbpP9les3JGoqCOZwKHk97jKmUu11Vb580H83o3fgd6u2U-s4RPJ5QugWVTCfRjUE4ngrUfl_NDY8jzTWvy0434VIeA5Q69AhPT9ayPjKXOXzIueASJBa9mSD5jHn4WL9H2S3c3l3sOj727dA3NIzt4ZwrA2jqSJmttVizdUODKSGPxj5Bhk4fm8HC5tdBgVQ' },
];

const ProfileScreen = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single();
        if (error) {
          console.error(error);
        } else {
          setProfile(data);
        }
      };
      fetchProfile();
    }
  }, [user]);

  if (!profile) {
    return null; // Or a loading spinner
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.profileHeader}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAegf34TPnToFYFeKsXFK9A5u9-jyxVxU6tXeMh5iFONrN6P3IcTrb_4klLs1MY1JCXUDzqpmmd1XUSl5a10wQfzPsE0Rv9Uai2EuFdHqe9SentJauHGtGh0rrsDpVGLTu1lmaMzwcUhYtlmss-AtMIj9Bfe_MimEmLWFWh0iCjHlPFo50oq-wnAQroKBHbwj26uZ0yE_hKhiQwAdEs4TaXJIV3YEubZ567wTPVd-EBKVBC6Nj3BtUcQrayhxlyXBeIvTCrVYo4_w' }}
              style={styles.avatar}
            />
            <Text style={styles.username}>{profile.username}</Text>
            <Text style={styles.level}>Level {profile.level} Explorer</Text>
          </View>
          <View style={styles.xpContainer}>
            <View style={styles.xpLabels}>
              <Text style={styles.xpText}>XP</Text>
              <Text style={styles.xpValue}>{profile.xp} / 10000</Text>
            </View>
            <View style={styles.xpBar}>
              <View style={[styles.xpFill, { width: `${(profile.xp / 10000) * 100}%` }]} />
            </View>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <View style={styles.statHeader}>
                <MaterialCommunityIcons name="bitcoin" size={20} color="#607AFB" />
                <Text style={styles.statTitle}>Coins</Text>
              </View>
              <Text style={styles.statValue}>{profile.coins}</Text>
            </View>
            <View style={styles.stat}>
              <View style={styles.statHeader}>
                <MaterialCommunityIcons name="fire" size={20} color="#607AFB" />
                <Text style={styles.statTitle}>Streak</Text>
              </View>
              <Text style={styles.statValue}>15 Days</Text>
            </View>
          </View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Badges</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal contentContainerStyle={styles.badges}>
            {badges.map(badge => (
              <View key={badge.name} style={styles.badge}>
                <View style={styles.badgeIconContainer}>
                  <MaterialCommunityIcons name={badge.icon as any} size={40} color="white" />
                </View>
                <Text style={styles.badgeName}>{badge.name}</Text>
              </View>
            ))}
          </ScrollView>
          <Text style={styles.sectionTitle}>Scan Log</Text>
          {scanLog.map(item => (
            <View key={item.name} style={styles.logItem}>
              <Image source={{ uri: item.image }} style={styles.logImage} />
              <View style={styles.logInfo}>
                <Text style={styles.logName}>{item.name}</Text>
                <Text style={styles.logDate}>{item.date}</Text>
              </View>
              <Text style={styles.logXp}>+{item.xp} XP</Text>
            </View>
          ))}
        </ScrollView>
        <BottomNavBar />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f1323',
  },
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: '#607AFB',
    marginBottom: 8,
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  level: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  xpContainer: {
    marginBottom: 16,
  },
  xpLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  xpText: {
    color: 'white',
  },
  xpValue: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  xpBar: {
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  xpFill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: '#607AFB',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stat: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    width: '48%',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statTitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  viewAll: {
    color: '#607AFB',
  },
  badges: {
    paddingBottom: 16,
  },
  badge: {
    alignItems: 'center',
    marginRight: 16,
  },
  badgeIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(96, 122, 251, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeName: {
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 4,
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  logImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  logInfo: {
    flex: 1,
  },
  logName: {
    color: 'white',
    fontWeight: 'bold',
  },
  logDate: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  logXp: {
    color: '#607AFB',
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
