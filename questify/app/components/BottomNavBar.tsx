import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';

const navItems = [
  { name: 'Home', icon: 'home-variant-outline', href: '/screens/QuestFeedScreen' },
  { name: 'Quests', icon: 'compass-outline', href: '/screens/QuestMapScreen' },
  { name: 'Scan', icon: 'qrcode-scan', href: '/screens/CameraScreen' },
  { name: 'Social', icon: 'account-group-outline', href: '/screens/SocialFeedScreen' },
  { name: 'Profile', icon: 'account-circle-outline', href: '/screens/ProfileScreen' },
];

const BottomNavBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.navBar}>
      {navItems.map(item => {
        const isActive = pathname === item.href;
        if (item.name === 'Scan') {
          return (
            <TouchableOpacity key={item.name} style={styles.scanButton} onPress={() => router.push(item.href)}>
              <MaterialCommunityIcons name={item.icon as any} size={40} color="#101f22" />
            </TouchableOpacity>
          );
        }
        return (
          <TouchableOpacity key={item.name} style={styles.navItem} onPress={() => router.push(item.href)}>
            <MaterialCommunityIcons name={item.icon as any} size={24} color={isActive ? '#0dccf2' : 'rgba(255, 255, 255, 0.6)'} />
            <Text style={[styles.navText, isActive && { color: '#0dccf2' }]}>{item.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 96,
    backgroundColor: 'rgba(16, 31, 34, 0.8)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 12,
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  scanButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#0dccf2',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateY: -32 }],
    shadowColor: '#0dccf2',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
});

export default BottomNavBar;
