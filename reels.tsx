
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const reels = [
  {
    id: '1',
    username: 'leon.kennedy',
    profileImage: require('../../assets/images/leonPfp.jpg'),
    reelImage: require('../../assets/images/leonPost.jpg'),
    caption: 'Another day, another mission. 🧟',
    likes: '125K',
    comments: '2,458',
    audio: 'Original audio',
  },
  {
    id: '2',
    username: 'sukuna',
    profileImage: require('../../assets/images/sukunaPfp.jpg'),
    reelImage: require('../../assets/images/sukunaPost.jpg'),
    caption: 'Know your place. 👑',
    likes: '982K',
    comments: '12.1K',
    audio: 'Original audio',
  },
  {
    id: '3',
    username: 'ada.wong',
    profileImage: require('../../assets/images/adaPfp.jpg'),
    reelImage: require('../../assets/images/adaPost.jpg'),
    caption: 'Always one step ahead. ❤️',
    likes: '256K',
    comments: '5,672',
    audio: 'Original audio',
  },
];

export default function ReelsScreen() {
  const [likedReels, setLikedReels] = useState<string[]>([]);
  const [savedReels, setSavedReels] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    setLikedReels((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleSave = (id: string) => {
    setSavedReels((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <ScrollView
        pagingEnabled
        showsVerticalScrollIndicator={false}
      >
        {reels.map((reel) => {
          const isLiked = likedReels.includes(reel.id);
          const isSaved = savedReels.includes(reel.id);

          return (
            <View key={reel.id} style={styles.reelContainer}>
              <Image
                source={reel.reelImage}
                style={styles.reelImage}
                resizeMode="cover"
              />

              {/* TOP HEADER */}
              <View style={styles.topHeader}>
                <Text style={styles.reelsTitle}>Reels</Text>
                <TouchableOpacity>
                  <Ionicons
                    name="camera-outline"
                    size={28}
                    color="white"
                  />
                </TouchableOpacity>
              </View>

              {/* RIGHT SIDE ACTIONS */}
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => toggleLike(reel.id)}
                >
                  <Ionicons
                    name={isLiked ? 'heart' : 'heart-outline'}
                    size={32}
                    color={isLiked ? '#FF3040' : 'white'}
                  />
                  <Text style={styles.actionText}>
                    {isLiked ? 'Liked' : reel.likes}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={30}
                    color="white"
                  />
                  <Text style={styles.actionText}>
                    {reel.comments}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons
                    name="paper-plane-outline"
                    size={30}
                    color="white"
                  />
                  <Text style={styles.actionText}>Share</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => toggleSave(reel.id)}
                >
                  <Ionicons
                    name={isSaved ? 'bookmark' : 'bookmark-outline'}
                    size={29}
                    color="white"
                  />
                  <Text style={styles.actionText}>
                    {isSaved ? 'Saved' : 'Save'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons
                    name="ellipsis-horizontal"
                    size={28}
                    color="white"
                  />
                </TouchableOpacity>
              </View>

              {/* BOTTOM INFORMATION */}
              <View style={styles.bottomInfo}>
                <View style={styles.userRow}>
                  <Image
                    source={reel.profileImage}
                    style={styles.profileImage}
                  />

                  <Text style={styles.username}>
                    {reel.username}
                  </Text>

                  <TouchableOpacity style={styles.followButton}>
                    <Text style={styles.followText}>Follow</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.caption}>
                  {reel.caption}
                </Text>

                <View style={styles.audioRow}>
                  <Ionicons
                    name="musical-notes"
                    size={14}
                    color="white"
                  />
                  <Text style={styles.audioText}>
                    {reel.audio}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  reelContainer: {
    width,
    height,
    backgroundColor: '#171717',
    justifyContent: 'center',
  },

  reelImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  topHeader: {
    position: 'absolute',
    top: 48,
    left: 18,
    right: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  reelsTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  actions: {
    position: 'absolute',
    right: 12,
    bottom: 135,
    alignItems: 'center',
    gap: 23,
  },

  actionButton: {
    alignItems: 'center',
    gap: 5,
  },

  actionText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600',
  },

  bottomInfo: {
    position: 'absolute',
    bottom: 35,
    left: 14,
    right: 75,
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  profileImage: {
    width: 35,
    height: 35,
    borderRadius: 18,
    marginRight: 9,
    borderWidth: 1,
    borderColor: 'white',
  },

  username: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },

  followButton: {
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginLeft: 12,
  },

  followText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },

  caption: {
    color: 'white',
    fontSize: 13,
    marginBottom: 10,
  },

  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  audioText: {
    color: 'white',
    fontSize: 12,
  },
});
