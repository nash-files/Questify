import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ImageBackground, TouchableOpacity, Image, FlatList } from 'react-native';
import BottomNavBar from '../components/BottomNavBar';
import QuestCard from '../components/QuestCard';
import { supabase } from '../services/supabase';

const QuestFeedScreen = () => {
  const [quests, setQuests] = useState<any[]>([]);

  useEffect(() => {
    const fetchQuests = async () => {
      const { data, error } = await supabase.from('quests').select('*');
      if (error) {
        console.error(error);
      } else {
        setQuests(data);
      }
    };
    fetchQuests();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7JeUt72q7mOPVwauNiKGkdV5VHt2B1jFmOQySTk5FdzgeyrOAzaod2nmsaGMjkjAvZH7oG2eCRBFckfilK_Cm-4XIufw2yfs4vzmgmJSWq_mqM9BC0tAzx7FtQqHIwjoXZIQ8XMSebYZZjFoqSPuf46VFBsQ-emJAQYJFo2eEU1oY_pZk30ihs0PnFhb50lkkG0xra5iGtuBRZFGE_eQw00z4wNUf2ftIWLTpIS0J6PnvRr5IwncLrd6AQaNbwAa4Vo-h3mLqHg' }}
        style={styles.backgroundImage}
      >
        <View style={styles.overlay} />
        <View style={styles.container}>
          <View style={styles.header}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKLK-RapzNZCkuZBi89i_EV7LuDp2-6iFEm64btcXYMX2sOQY_OkFdNMNURE5dS-1qB-boXC6G5ezbon6kz_h4SweVmWzUtvdOW1e5QxrG9XPUFbs-gcF9NtXrPzyAciP_EoSufm_BTSYXzjRPhN9Y_V6z38lA1JhOjJpOYL4DztwBXtiNxMqXvO6IQQSmNSIdueXXo1ceJY3Al61EuBEQ21-_q-CewGZxT7EA8BHdAhKUx-KV2Y91E3sANSdlkBUv-AaUdHpcIg' }}
              style={styles.avatar}
            />
            <Text style={styles.headerTitle}>Quest Feed</Text>
            <TouchableOpacity>
              <Text style={styles.headerIcon}>🔍</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={quests}
            renderItem={({ item }) => <QuestCard quest={item} />}
            keyExtractor={item => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
          />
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
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerIcon: {
    fontSize: 24,
    color: 'white',
  },
});

export default QuestFeedScreen;
