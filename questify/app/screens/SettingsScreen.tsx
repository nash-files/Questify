import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, Image, Switch } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SettingsScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEz5lLfWqj9-LrHcTfU3Q3-IiNcrSZCmUO2GDH9oGT5OX5JiUnNFpjGo7_-CNSVAvj8B7IrgJygfUSR29M5PujLZC6JC-NvJrCTZfZwBgtUoLPnrfE5D4CTAG6qrNg4m78NxjvWgYB3lxlcHBlG_DcFSU971DyvGZQvFi_YVkJF_54Asocu7ADDgQcp020x_2FHlkDgeeyTYCHmNhYbjy0yNG8JE1df0s2_2mAuaR93k8HvmJAZVYXyJ0dOaaEhzP9O-hxSOgCeA' }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.username}>aether_quest</Text>
              <Text style={styles.email}>user@email.com</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>ACCOUNT</Text>
          <View style={styles.section}>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="account-edit-outline" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Edit Profile</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="lock-outline" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Change Password</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="link-variant" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Connected Accounts</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>PREFERENCES</Text>
          <View style={styles.section}>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="bell-outline" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Notifications</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="eye-off-outline" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Privacy Settings</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
            <View style={styles.row}>
              <MaterialCommunityIcons name="theme-light-dark" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Dark Mode</Text>
              <Switch value={true} />
            </View>
          </View>

          <Text style={styles.sectionTitle}>SUPPORT & LEGAL</Text>
          <View style={styles.section}>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="help-circle-outline" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Help Center</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.row}>
              <MaterialCommunityIcons name="gavel" size={24} style={styles.icon} />
              <Text style={styles.rowText}>Terms of Service</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} style={styles.chevron} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <TouchableOpacity style={styles.logoutButton}>
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton}>
              <Text style={styles.deleteText}>Delete Account</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.version}>Version 1.0.2</Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1e1022',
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
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  username: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  email: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  sectionTitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  icon: {
    color: 'white',
    marginRight: 16,
  },
  rowText: {
    flex: 1,
    color: 'white',
  },
  chevron: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  logoutButton: {
    padding: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: '#c113ec',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  deleteText: {
    color: 'red',
  },
  version: {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default SettingsScreen;
