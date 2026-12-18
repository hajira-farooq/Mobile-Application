import React, { useState } from 'react';
import { router } from 'expo-router';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// profile pictures and post images
const imageLinks = {
  leonPfp: require('../../assets/images/leonPfp.jpg'),
  leonPost: require('../../assets/images/leonPost.jpg'),

  sukunaPfp: require('../../assets/images/sukunaPfp.jpg'),
  sukunaPost: require('../../assets/images/sukunaPost.jpg'),

  adaPfp: require('../../assets/images/adaPfp.jpg'),
  adaPost: require('../../assets/images/adaPost.jpg'),

  myPfp: require('../../assets/images/myPfp.jpg'),
  nailPfp: require('../../assets/images/nailPfp.jpg'),
};

// story
const stories = [
  {
    id: '1',
    username: 'Your story',
    image: imageLinks.myPfp,
    own: true,
  },
  {
    id: '2',
    username: 'leon.kennedy',
    image: imageLinks.leonPfp,
  },
  {
    id: '3',
    username: 'sukuna',
    image: imageLinks.sukunaPfp,
  },
  {
    id: '4',
    username: 'ada.wong',
    image: imageLinks.adaPfp,
  },
  {
    id: '5',
    username: 'unknown',
    image: imageLinks.nailPfp,
  },
];

// posts
const posts = [
  {
    id: '1',
    username: 'leon.kennedy',
    location: 'Raccoon City',
    profileImage: imageLinks.leonPfp,
    postImage: imageLinks.leonPost,
    likes: '12,458',
    caption: 'Another day, another mission in Raccoon City',
    comments: 'View all 248 comments',
  },
  {
    id: '2',
    username: 'sukuna',
    location: 'Shrine',
    profileImage: imageLinks.sukunaPfp,
    postImage: imageLinks.sukunaPost,
    likes: '98,921',
    caption: 'Know your place',
    comments: 'View all 1,132 comments',
  },
  {
    id: '3',
    username: 'ada.wong',
    location: 'Somewhere in Europe',
    profileImage: imageLinks.adaPfp,
    postImage: imageLinks.adaPost,
    likes: '25,672',
    caption: 'Always one step aheaddd',
    comments: 'View all 387 comments',
  },
];

export default function HomeScreen() {
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    setLikedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((postId) => postId !== id)
        : [...previous, id]
    );
  };

  const toggleSave = (id: string) => {
    setSavedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((postId) => postId !== id)
        : [...previous, id]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        //header
        <View style={styles.header}>
          <Text style={styles.logo}>Instagram</Text>

          <View style={styles.headerIcons}>
            <TouchableOpacity>
              <Ionicons name="heart-outline" size={27} color="white" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.headerMessage}>
              <Ionicons name="paper-plane-outline" size={26} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        //stories
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.storiesContainer}>
          {stories.map((story) => (
            <TouchableOpacity key={story.id} style={styles.story}>
              <View
                style={[
                  styles.storyBorder,
                  story.own && styles.ownStoryBorder,
                ]}>
                <Image
                  source={story.image}
                  style={styles.storyImage}/>

                {story.own && (
                  <View style={styles.addStory}>
                    <Ionicons name="add" size={16} color="white" />
                  </View>
                )}
              </View>

              <Text style={styles.storyUsername}>
                {story.username}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        //posts
        {posts.map((post) => {
          const isLiked = likedPosts.includes(post.id);
          const isSaved = savedPosts.includes(post.id);

          return (
            <TouchableOpacity
              key={post.id}
              style={styles.post}
              activeOpacity={1}
              onPress={() =>
                router.push({
                  pathname: '/post-detail',
                  params: { id: post.id },
                })
              }>
              //post header
              <View style={styles.postHeader}>
                <View style={styles.userInfo}>
                  <Image
                    source={post.profileImage}
                    style={styles.postProfileImage}/>

                  <View>
                    <Text style={styles.username}>
                      {post.username}
                    </Text>
                    <Text style={styles.location}>
                      {post.location}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity>
                  <Ionicons
                    name="ellipsis-horizontal"
                    size={23}
                    color="white"/>
                </TouchableOpacity>
              </View>

              //post image
              <Image
                source={post.postImage}
                style={styles.postImage}
                resizeMode="cover"/>

              //post actions
              <View style={styles.postActions}>
                <View style={styles.leftActions}>
                  <TouchableOpacity onPress={() => toggleLike(post.id)}>
                    <Ionicons
                      name={isLiked ? 'heart' : 'heart-outline'}
                      size={27}
                      color={isLiked ? '#FF3040' : 'white'}/>
                  </TouchableOpacity>

                  <TouchableOpacity>
                    <Ionicons
                      name="chatbubble-outline"
                      size={25}
                      color="white"/>
                  </TouchableOpacity>

                  <TouchableOpacity>
                    <Ionicons
                      name="paper-plane-outline"
                      size={25}
                      color="white"/>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => toggleSave(post.id)}>
                  <Ionicons
                    name={isSaved ? 'bookmark' : 'bookmark-outline'}
                    size={26}
                    color="white"
                  />
                </TouchableOpacity>
              </View>

              //likes
              <Text style={styles.likes}>
                {post.likes} likes
                {isLiked ? ' · You liked this' : ''}
              </Text>

              //caption
              <Text style={styles.caption}>
                <Text style={styles.username}>{post.username} </Text>
                {post.caption}
              </Text>

              //comments
              <Text style={styles.comments}>
                {post.comments}
              </Text>

              <Text style={styles.time}>2 HOURS AGO</Text>
            </TouchableOpacity>
          );
        })}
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
  logo: {
    color: 'white',
    fontSize: 29,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerMessage: {
    marginLeft: 20,
  },
  storiesContainer: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#292929',
  },
  story: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 70,
  },
  storyBorder: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
    borderColor: '#E1306C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ownStoryBorder: {
    borderColor: '#666666',
  },
  storyImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  addStory: {
    position: 'absolute',
    bottom: -1,
    right: -2,
    backgroundColor: '#0095F6',
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#090D12',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyUsername: {
    color: 'white',
    fontSize: 11,
    marginTop: 6,
  },
  post: {
    marginBottom: 20,
  },
  postHeader: {
    height: 58,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postProfileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  username: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
  },
  location: {
    color: 'white',
    fontSize: 11,
    marginTop: 2,
  },
  postImage: {
    width: '100%',
    height: 390,
    backgroundColor: '#222222',
  },
  postActions: {
    paddingHorizontal: 13,
    paddingTop: 11,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
  },
  likes: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    paddingHorizontal: 13,
    marginBottom: 5,
  },
  caption: {
    color: 'white',
    fontSize: 13,
    paddingHorizontal: 13,
    lineHeight: 19,
  },
  comments: {
    color: '#A0A0A0',
    fontSize: 12,
    paddingHorizontal: 13,
    marginTop: 5,
  },
  time: {
    color: '#777777',
    fontSize: 9,
    paddingHorizontal: 13,
    marginTop: 7,
  },
});