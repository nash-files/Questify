import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import BottomNavBar from '../components/BottomNavBar';

const categories = ['All', 'Avatars', 'Filters', 'Items', 'Quests'];

const items = [
  { name: 'Cyberpunk Visor', price: 500, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjue1gAgoScVBeql6YRIBgH5rsm_UZFcL4K8p7cWXcx4ODz4lY_Vy6t0koVnBTT9ajJ0ClNlRp1pIexjp41nELBwgbO4ekwDIEramW4j-VnLBj-CGt0jSjXBTPUwm-NRcI_hDwj5hHPrJh1ta7v74rqFfYjTsE_9h9Rk5HRhABCxhD2rqu7tMZLgaXIlSIxT7RhxzEfHoxJEGr2qYPujbmcrctuh8WqpL0q5dOP3ZP7nozaVUB0ZD-ulCNUjzgCZJW1GF8r2gYMw', tag: 'New' },
  { name: 'Hologram Filter', price: 300, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLuEcbstJCE4g0QNtSJGE5BtjCbB3dTNaOTt52qthkVZ9DvHhWrEIparnyYD68gQmVNc_Cc3_gpbRUx_Z0cb3f8iFIaj1BZC-b5AxFO8OQDJxBuPca6r2VUzijE6JcH3AVRijfnzI_QRluBYSpbtqU7gwwcarZKxChDRBA0wPpAAp0CI8eGI0ijYQpB1SzbVFiF0cKubxdLDZwJ6abl5j4IwfBCglhR9vLrF8sSN6fQo1PfR7JX9wwGCQCXLGaOe7dKkPEpVEh5g', tag: 'Limited' },
  { name: 'Neon Wings', price: 750, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH18yPZ3lZiFZtYbulkPFisGgEqoR2CD1RNBwez8C1lOcJW8wOLdaNIiM9X81Gh_WCht869lao7B_D84t6_X8XFPbvxdhU57ekAQ3IabpUkvsdf1EvUgqEi_WycQSK6xFzlDjeRHz9t_tsGkd52lANWHpjWi6Ex1a40tX4Efo0ejyMRSmRmz7M5QvmASJKqDYKSsTF_yZlrGODPGuL2WOa8mjpTrQ0fFb9jJ1wPz4vJbttxMKnu2BmV2gFr5M2mCZxxw9GtowVZg', owned: true },
  { name: 'Dragon Quest', price: 1000, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA099Vh9X7Hp2RrDr0aKA1zVw9_X7jQxfef3Tm0iPqhjTg5gjgeaQq1laVgUACTZjyxNRp2cJcm1owvhek_ZPH83yRAs62kIzPsYPrJBwE5P9OYHcjVlBIakpqV7wlOxdlcrUEHnqcHTBPrFYh5s08IteTsfumS5-CwUM-nMbnYTMNj3vTZ832tIL5g9v9aNz-sn6zEcdVUQasPtL930nZ2PBwIVc35AwLWDZAzp4HWAq4XlCPkYerBnj1YaduVPxp6ia0G-cogwg', tag: 'New' },
  { name: 'Glitch Aura', price: 350, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXMp7uydnyUHBSSpRBYqfOnhIeKFMFvQAjXKKLR_tZSNI1Toq9l5satRLYlxJla-QYCQ9GQ6fl2M4UFA4BVNHbl9wIfGHQM7gpTkeyjSm1V7PJWIAb2hnuuZv9Ni1q5zwp7ijXCNZcwkgJ7ZCVu_QfWUMRSVod26hWajRZ2MN2AnIu9T1Z5xam75FOF3NbKsnjS9-zDtkeYw4sc-OLXDiiJZLYWANKkffeQLctW0OuTQOWPMwx9tDx1c2s0atbU4PXG_aaQZ9Z7w' },
  { name: 'Cosmic Pet', price: 800, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgE97QQ4xvNhWsvhr54Z2rahg4oEWDg61GmlAy5DvGhC1mKiPTUtlnMm7SEAZ6NQpOnNo2kD2ltE4cFKFJXAx28Ig6gV-ofsKBYBVdOKhpGkEFNF6rxTMjHo9iF1_mod-vQNbxh61aQcGWhahZFl2zCVgG-jAKUYZ_Sj0RCirhRbLPFH2dQ9pMsqSC2kh4stp3-hDNQZoCXQjO0lS3b-ut7VHQ2gPu7ge0Ze_TEdD0KXJkxS4A1tpxq_VKEKRWFpKQZJ73pfY1dQ' },
];

const RewardsShopScreen = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Rewards Shop</Text>
          <View style={styles.coinsContainer}>
            <MaterialCommunityIcons name="bitcoin" size={16} color="#0dccf2" />
            <Text style={styles.coins}>1,250</Text>
          </View>
        </View>
        <View style={styles.categories}>
          <ScrollView horizontal contentContainerStyle={styles.categoriesScroll}>
            {categories.map(category => (
              <TouchableOpacity
                key={category}
                style={[styles.category, activeCategory === category && styles.activeCategory]}
                onPress={() => setActiveCategory(category)}
              >
                <Text style={[styles.categoryText, activeCategory === category && styles.activeCategoryText]}>{category}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <ScrollView contentContainerStyle={styles.itemsGrid}>
          {items.map(item => (
            <View key={item.name} style={styles.itemCard}>
              <ImageBackground source={{ uri: item.image }} style={styles.itemImage}>
                {item.tag && <Text style={styles.itemTag}>{item.tag}</Text>}
                {item.owned && (
                  <View style={styles.ownedOverlay}>
                    <Text style={styles.ownedText}>Owned</Text>
                  </View>
                )}
              </ImageBackground>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.price} Coins</Text>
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
    backgroundColor: '#101f22',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  coinsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(13, 204, 242, 0.2)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  coins: {
    color: '#0dccf2',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  categories: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoriesScroll: {
    paddingHorizontal: 16,
  },
  category: {
    paddingVertical: 12,
    marginRight: 24,
  },
  activeCategory: {
    borderBottomWidth: 3,
    borderBottomColor: '#0dccf2',
  },
  categoryText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: 'bold',
  },
  activeCategoryText: {
    color: 'white',
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
  },
  itemCard: {
    width: '48%',
    marginBottom: 16,
  },
  itemImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  itemTag: {
    backgroundColor: 'rgba(13, 204, 242, 0.8)',
    color: 'white',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    margin: 8,
    fontSize: 12,
    fontWeight: 'bold',
  },
  ownedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ownedText: {
    color: 'white',
    fontWeight: 'bold',
  },
  itemName: {
    color: 'white',
    marginTop: 8,
  },
  itemPrice: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default RewardsShopScreen;
