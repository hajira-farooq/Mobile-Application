
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const imageSize = width / 3;

const profilePosts = [
  require('../../assets/images/leonPost.jpg'),
  require('../../assets/images/sukunaPost.jpg'),
  require('../../assets/images/adaPost.jpg'),
];

export default function ProfileScreen() {
  const [selectedTab, setSelectedTab] = useState('grid');
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.username}>hajira@sait</Text>

          <View style={styles.headerIcons}>
            <TouchableOpacity>
              <Ionicons name="add-circle-outline" size={27} color="white" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuButton}>
              <Ionicons name="menu" size={29} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* PROFILE INFORMATION */}
        <View style={styles.profileInfo}>

          <View style={styles.topProfile}>
            <Image
              source={require('../../assets/images/myPfp.jpg')}
              style={styles.profileImage}
            />

            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>3</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>

              <View style={styles.stat}>
                <Text style={styles.statNumber}>1,284</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>

              <View style={styles.stat}>
                <Text style={styles.statNumber}>356</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
            </View>
          </View>

          {/* BIO */}
          <View style={styles.bio}>
            <Text style={styles.displayName}>Hajira</Text>

            <Text style={styles.bioText}>
              Student life ✨
            </Text>

            <Text style={styles.bioText}>
              SAIT 🎓
            </Text>
          </View>

          {/* PROFILE BUTTONS */}
          <View style={styles.profileButtons}>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.buttonText}>Edit profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.buttonText}>Share profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.addFriendButton}>
              <Ionicons name="person-add-outline" size={18} color="white" />
            </TouchableOpacity>
          </View>

        </View>

        {/* STORY HIGHLIGHTS */}
        <View style={styles.highlights}>
          <TouchableOpacity style={styles.highlight}>
            <View style={styles.highlightCircle}>
              <Ionicons name="add" size={30} color="white" />
            </View>
            <Text style={styles.highlightText}>New</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.highlight}>
            <View style={styles.highlightCircle}>
              <Image
                source={require('../../assets/images/leonPfp.jpg')}
                style={styles.highlightImage}
              />
            </View>
            <Text style={styles.highlightText}>Favs</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.highlight}>
            <View style={styles.highlightCircle}>
              <Image
                source={require('../../assets/images/sukunaPfp.jpg')}
                style={styles.highlightImage}
              />
            </View>
            <Text style={styles.highlightText}>✨</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.highlight}>
            <View style={styles.highlightCircle}>
              <Image
                source={require('../../assets/images/adaPfp.jpg')}
                style={styles.highlightImage}
              />
            </View>
            <Text style={styles.highlightText}>Life</Text>
          </TouchableOpacity>
        </View>

        {/* PROFILE TABS */}
        <View style={styles.profileTabs}>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === 'grid' && styles.activeTab,
            ]}
            onPress={() => setSelectedTab('grid')}
          >
            <Ionicons
              name="grid"
              size={23}
              color={selectedTab === 'grid' ? 'white' : '#777'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === 'tagged' && styles.activeTab,
            ]}
            onPress={() => setSelectedTab('tagged')}
          >
            <Ionicons
              name="person-outline"
              size={23}
              color={selectedTab === 'tagged' ? 'white' : '#777'}
            />
          </TouchableOpacity>
        </View>

        {/* POST GRID */}
        {selectedTab === 'grid' ? (
          <View style={styles.postGrid}>
            {profilePosts.map((post, index) => (
              <TouchableOpacity key={index}>
                <Image
                  source={post}
                  style={styles.postImage}
                />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyTagged}>
            <Ionicons name="person-outline" size={35} color="#777" />
            <Text style={styles.emptyText}>No tagged posts yet</Text>
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D12',
  },

  header: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  username: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },

  menuButton: {
    marginLeft: 5,
  },

  profileInfo: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  topProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileImage: {
    width: 85,
    height: 85,
    borderRadius: 43,
  },

  statsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  stat: {
    alignItems: 'center',
  },

  statNumber: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },

  statLabel: {
    color: 'white',
    fontSize: 12,
    marginTop: 4,
  },

  bio: {
    marginTop: 12,
  },

  displayName: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  bioText: {
    color: 'white',
    fontSize: 13,
    marginTop: 2,
  },

  profileButtons: {
    flexDirection: 'row',
    marginTop: 17,
    gap: 7,
  },

  editButton: {
    flex: 1,
    height: 34,
    backgroundColor: '#262626',
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
  },

  addFriendButton: {
    width: 38,
    height: 34,
    backgroundColor: '#262626',
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },

  highlights: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingTop: 23,
    paddingBottom: 17,
    gap: 18,
  },

  highlight: {
    alignItems: 'center',
  },

  highlightCircle: {
    width: 65,
    height: 65,
    borderRadius: 33,
    borderWidth: 1.5,
    borderColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  highlightImage: {
    width: '100%',
    height: '100%',
    borderRadius: 33,
  },

  highlightText: {
    color: 'white',
    fontSize: 11,
    marginTop: 6,
  },

  profileTabs: {
    flexDirection: 'row',
    height: 48,
    borderTopWidth: 0.5,
    borderTopColor: '#333',
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeTab: {
    borderTopWidth: 1.5,
    borderTopColor: 'white',
  },

  postGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  postImage: {
    width: imageSize,
    height: imageSize * 1.35,
    borderWidth: 0.5,
    borderColor: '#090D12',
  },

  emptyTagged: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 65,
  },

  emptyText: {
    color: '#888',
    marginTop: 12,
    fontSize: 13,
  },
});
