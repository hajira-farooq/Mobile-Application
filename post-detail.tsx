import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// POST DATA
const posts = [
  {
    id: '1',
    username: 'leon.kennedy',
    location: 'Raccoon City',
    profileImage: require('../assets/images/leonPfp.jpg'),
    postImage: require('../assets/images/leonPost.jpg'),
    likes: '12,458',
    caption: 'Another day, another mission in Raccoon City.',
    comments: [
      { username: 'ada.wong', text: 'Looking good, Leon. ❤️' },
      { username: 'sukuna', text: 'Pathetic.' },
      { username: 'hajira@sait', text: 'Love this! 🔥' },
    ],
  },
  {
    id: '2',
    username: 'sukuna',
    location: 'Shrine',
    profileImage: require('../assets/images/sukunaPfp.jpg'),
    postImage: require('../assets/images/sukunaPost.jpg'),
    likes: '98,921',
    caption: 'Know your place.',
    comments: [
      { username: 'leon.kennedy', text: 'Not impressed.' },
      { username: 'ada.wong', text: 'Interesting.' },
    ],
  },
  {
    id: '3',
    username: 'ada.wong',
    location: 'Somewhere in Europe',
    profileImage: require('../assets/images/adaPfp.jpg'),
    postImage: require('../assets/images/adaPost.jpg'),
    likes: '25,672',
    caption: 'Always one step ahead. ❤️',
    comments: [
      { username: 'leon.kennedy', text: 'Where are you?' },
      { username: 'hajira@sait', text: 'Gorgeous! ❤️' },
    ],
  },
];

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const post = posts.find((item) => item.id === id) || posts[0];

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [commentText, setCommentText] = useState('');

  const [comments, setComments] = useState(post.comments);

  const addComment = () => {
    if (commentText.trim().length === 0) return;

    setComments((previous) => [
      ...previous,
      { username: 'hajira@sait', text: commentText.trim() },
    ]);

    setCommentText('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={27} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Posts</Text>

        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={25} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* USER INFORMATION */}
        <View style={styles.postHeader}>
          <View style={styles.userInfo}>
            <Image
              source={post.profileImage}
              style={styles.profileImage}
            />

            <View>
              <Text style={styles.username}>{post.username}</Text>
              <Text style={styles.location}>{post.location}</Text>
            </View>
          </View>

          <TouchableOpacity>
            <Ionicons name="ellipsis-horizontal" size={22} color="white" />
          </TouchableOpacity>
        </View>

        {/* POST IMAGE */}
        <Image
          source={post.postImage}
          style={styles.postImage}
          resizeMode="cover"
        />

        {/* ACTION BUTTONS */}
        <View style={styles.actions}>
          <View style={styles.leftActions}>
            <TouchableOpacity onPress={() => setLiked(!liked)}>
              <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={28}
                color={liked ? '#FF3040' : 'white'}
              />
            </TouchableOpacity>

            <TouchableOpacity>
              <Ionicons
                name="chatbubble-outline"
                size={26}
                color="white"
              />
            </TouchableOpacity>

            <TouchableOpacity>
              <Ionicons
                name="paper-plane-outline"
                size={26}
                color="white"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => setSaved(!saved)}>
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={27}
              color="white"
            />
          </TouchableOpacity>
        </View>

        {/* LIKES */}
        <Text style={styles.likes}>
          {post.likes} likes {liked ? ' · You liked this' : ''}
        </Text>

        {/* CAPTION */}
        <Text style={styles.caption}>
          <Text style={styles.username}>{post.username} </Text>
          {post.caption}
        </Text>

        {/* COMMENTS */}
        <View style={styles.commentsSection}>
          <Text style={styles.commentsTitle}>
            Comments ({comments.length})
          </Text>

          {comments.map((comment, index) => (
            <View key={index} style={styles.comment}>
              <Text style={styles.commentText}>
                <Text style={styles.commentUsername}>
                  {comment.username}{' '}
                </Text>
                {comment.text}
              </Text>

              <TouchableOpacity>
                <Ionicons
                  name="heart-outline"
                  size={17}
                  color="#A8A8A8"
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>

      </ScrollView>

      {/* ADD COMMENT */}
      <View style={styles.commentInputContainer}>
        <TextInput
          value={commentText}
          onChangeText={setCommentText}
          placeholder="Add a comment..."
          placeholderTextColor="#888"
          style={styles.commentInput}
        />

        <TouchableOpacity onPress={addComment}>
          <Text style={styles.postButton}>Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D12',
  },

  header: {
    height: 58,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderBottomColor: '#333',
  },

  headerTitle: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },

  postHeader: {
    height: 62,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },

  username: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },

  location: {
    color: '#AAAAAA',
    fontSize: 11,
    marginTop: 3,
  },

  postImage: {
    width: '100%',
    height: 400,
    backgroundColor: '#222',
  },

  actions: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  likes: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
    paddingHorizontal: 14,
    marginBottom: 8,
  },

  caption: {
    color: 'white',
    fontSize: 13,
    paddingHorizontal: 14,
    lineHeight: 20,
  },

  commentsSection: {
    paddingHorizontal: 14,
    paddingTop: 22,
    paddingBottom: 20,
  },

  commentsTitle: {
    color: '#AAAAAA',
    fontSize: 14,
    marginBottom: 17,
  },

  comment: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },

  commentText: {
    color: 'white',
    fontSize: 13,
    flex: 1,
    marginRight: 10,
  },

  commentUsername: {
    fontWeight: 'bold',
  },

  commentInputContainer: {
    minHeight: 55,
    borderTopWidth: 0.5,
    borderTopColor: '#333',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  commentInput: {
    flex: 1,
    color: 'white',
    fontSize: 13,
  },

  postButton: {
    color: '#3797F0',
    fontWeight: 'bold',
    padding: 10,
  },
});
