import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ImageBackground, Image, TouchableOpacity } from 'react-native';
import BottomNavBar from '../components/BottomNavBar';

const QuestMapScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvIMWI1ShcjRTPRNBM8ydviyhLVmiTV7f-Twv3EJtixA_4vy9TbN-2UZ1ZazsXUzgGeMI00K8s7GON3EhOfBZWiIA1uc4UGtlbRXGiRMlU66fsI_sSyWp0AYC2kqVSG5riB5lv8NQNtP0hl3Qb_mtlOzi8YALW8ltkOcEO_wqvce771j436kz4H_8bLx0LW8Qw9_iNNDGXslM3Z8IsjMjslw39p4jRu6PyMlqSjWNNPvL83ajoLaLp1r7ZS-L4bj0PuaoUx0ABVA' }}
        style={styles.backgroundImage}
      >
        <View style={styles.overlay} />
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAv4rxgmuGGBKyNSSoKfNJ_66qpJypsilIqtJP2MgBchpoeZugvEMgaslnjyr3RNY_fejazhusNSjEOQBTctiM9uqmLr-FB_tqKenfDbiIoAX_Ife9lIVw1yL7EgAkVmhSMdsAk3zrU01ENeBr8GKwilkuzjs1sKJ8-FHV5qH-kF1gISKA573eN0bknUOCIx5d8UOsL9K09W5MkcQz5om5lkp_WdjqT3dQZjEjnc4B5ZHdJrsBwsuYX4tldz9imek1T7W0kdiR11w' }}
                style={styles.avatar}
              />
              <View>
                <Text style={styles.username}>Alex_Z</Text>
                <Text style={styles.level}>Level 12</Text>
              </View>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>🔍</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>⚙️</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressText}>Progress</Text>
              <Text style={styles.progressValue}>1250 / 2000 XP</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>
          <View style={styles.mapActions}>
            <TouchableOpacity style={styles.mapActionButton}>
              <Text style={styles.mapActionIcon}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapActionButton}>
              <Text style={styles.mapActionIcon}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.mapActionButton, { marginTop: 8 }]}>
              <Text style={styles.mapActionIcon}>📍</Text>
            </TouchableOpacity>
          </View>
        </View>
        <BottomNavBar />
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#101f22',
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16, 31, 34, 0.5)',
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  level: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  actionIcon: {
    fontSize: 20,
    color: 'white',
  },
  progressContainer: {
    marginTop: 16,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressText: {
    fontSize: 16,
    color: 'white',
  },
  progressValue: {
    fontSize: 14,
    color: '#0dccf2',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressFill: {
    width: '62.5%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#0dccf2',
  },
  mapActions: {
    alignSelf: 'flex-end',
  },
  mapActionButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 31, 34, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  mapActionIcon: {
    fontSize: 24,
    color: 'white',
  },
});

export default QuestMapScreen;
