import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const QuestCompletionPost = () => {
  return (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <Image
          source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb6dcJPJYYY9Dsn9QlRD2d8cd3qSgfjA6KIeBz0t1L3GSWglPWWd9u9VoTl4oP1dIxOjDsQblyxetAwfNe_qojtmm8VJZCLbmVz6t9789sfcvrQGCcq7XZZNrmvNdHe4WfpEpzLlGaBhqPlhvMOiMBtXY207DD9x3IHPaUhiLX4BlqSAtNXA-t7j6l-XFGM338pDd7m0ZrnMTvgPDk-ETH18Rt5vHMpdJkcRRN8hmqe5aF9u2WrmtVw1VpstTpj3G4jo7WQkfEbg' }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.username}>Alex</Text>
          <Text style={styles.postTime}>2 hours ago</Text>
        </View>
      </View>
      <Text style={styles.postText}>The city is my playground! Scanned 10 landmarks and found the hidden mural. #UrbanExplorer #QuestComplete</Text>
      <ImageBackground
        source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1WwLjlf9GivSSQ-5-3QFE9qN_EHW9pj2s1vPDr8ascMzr668-b3_7F2txe-zsvs_HPEUTEVRwfYY1eg9pr0F3wJuSnJ-1matBieOGnJH5npfBXWDZxzHRuoheG2qK5YJ3FnJVSqw3agWKTwKyl_6jaPl8RdWGRFfTArB5ce0oSwtJUAoTrkPgO0TKd5WBjpmK7RyPGHTQs5P40ehIVvgmh7XJB5zvR-5x3r-nwbXisIQpvjtwSzI4HQgax6_GZIaf5tpsuCe9UA' }}
        style={styles.postImage}
      >
        <View style={styles.imageOverlay}>
          <Text style={styles.questCompletion}>Quest Completion</Text>
          <Text style={styles.questName}>Urban Explorer</Text>
        </View>
      </ImageBackground>
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="heart-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>1.2k</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="comment-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>88</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <MaterialCommunityIcons name="share-outline" size={24} color="rgba(255, 255, 255, 0.6)" />
          <Text style={styles.actionText}>15</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.viewQuestButton}>
          <Text style={styles.viewQuestButtonText}>View Quest</Text>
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
    borderColor: 'rgba(13, 204, 242, 0.2)',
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
    borderColor: '#0dccf2',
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
  postImage: {
    width: '100%',
    aspectRatio: 4 / 3,
    justifyContent: 'flex-end',
  },
  imageOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 12,
  },
  questCompletion: {
    color: '#0dccf2',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  questName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    color: 'rgba(255, 255, 255, 0.6)',
    marginLeft: 4,
  },
  viewQuestButton: {
    backgroundColor: '#0dccf2',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  viewQuestButtonText: {
    color: '#101f22',
    fontWeight: 'bold',
  },
});

export default QuestCompletionPost;
