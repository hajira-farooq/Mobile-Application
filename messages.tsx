
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

// PROFILE IMAGES
const imageLinks = {
  myPfp: require('../../assets/images/myPfp.jpg'),
  leonPfp: require('../../assets/images/leonPfp.jpg'),
  sukunaPfp: require('../../assets/images/sukunaPfp.jpg'),
  adaPfp: require('../../assets/images/adaPfp.jpg'),
  nailPfp: require('../../assets/images/nailPfp.jpg'),
};

// NOTES
const notes = [
  {
    id: '1',
    username: 'Your note',
    image: imageLinks.myPfp,
    own: true,
    note: 'Currently offline...',
  },
  {
    id: '2',
    username: 'leon.kennedy',
    image: imageLinks.leonPfp,
    note: 'Another mission?',
  },
  {
    id: '3',
    username: 'sukuna',
    image: imageLinks.sukunaPfp,
    note: 'Weaklings.',
  },
  {
    id: '4',
    username: 'ada.wong',
    image: imageLinks.adaPfp,
    note: 'Keep your secrets.',
  },
];

// CONVERSATIONS
const conversations = [
  {
    id: '1',
    username: 'leon.kennedy',
    image: imageLinks.leonPfp,
    message: 'Are you safe?',
    time: '2m',
    unread: true,
    active: true,
  },
  {
    id: '2',
    username: 'sukuna',
    image: imageLinks.sukunaPfp,
    message: 'Know your place.',
    time: '15m',
    unread: true,
    active: false,
  },
  {
    id: '3',
    username: 'ada.wong',
    image: imageLinks.adaPfp,
    message: 'We need to talk.',
    time: '1h',
    unread: false,
    active: true,
  },
  {
    id: '4',
    username: 'unknown',
    image: imageLinks.nailPfp,
    message: 'Sent you a photo.',
    time: '3h',
    unread: false,
    active: false,
  },
];

export default function MessagesScreen() {
  const [searchText, setSearchText] = useState('');

  const filteredConversations = conversations.filter((person) =>
    person.username.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Messages</Text>

          <View style={styles.headerIcons}>
            <TouchableOpacity>
              <Ionicons
                name="create-outline"
                size={26}
                color="white"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons
              name="search-outline"
              size={20}
              color="#A8A8A8"
            />

            <TextInput
              placeholder="Search"
              placeholderTextColor="#A8A8A8"
              value={searchText}
              onChangeText={setSearchText}
              style={styles.searchInput}
            />

            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <Ionicons
                  name="close-circle"
                  size={18}
                  color="#A8A8A8"
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* NOTES */}
        <View style={styles.notesSection}>
          <Text style={styles.sectionTitle}>Notes</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {notes.map((person) => (
              <TouchableOpacity
                key={person.id}
                style={styles.noteItem}
              >
                <View style={styles.noteImageContainer}>
                  <Image
                    source={person.image}
                    style={styles.noteImage}
                  />

                  {person.own && (
                    <View style={styles.addNote}>
                      <Ionicons
                        name="add"
                        size={14}
                        color="white"
                      />
                    </View>
                  )}
                </View>

                <Text style={styles.noteText} numberOfLines={1}>
                  {person.note}
                </Text>

                <Text style={styles.noteUsername} numberOfLines={1}>
                  {person.username}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* MESSAGES TITLE */}
        <View style={styles.messageTitleRow}>
          <Text style={styles.sectionTitle}>Messages</Text>
          <TouchableOpacity>
            <Text style={styles.requestsText}>Requests</Text>
          </TouchableOpacity>
        </View>

        {/* CONVERSATION LIST */}
        {filteredConversations.map((person) => (
          <TouchableOpacity
            key={person.id}
            style={styles.conversation}
          >
            <View style={styles.profileContainer}>
              <Image
                source={person.image}
                style={styles.profileImage}
              />

              {person.active && (
                <View style={styles.activeDot} />
              )}
            </View>

            <View style={styles.conversationInfo}>
              <Text style={styles.username}>
                {person.username}
              </Text>

              <View style={styles.messagePreview}>
                <Text
                  style={[
                    styles.messageText,
                    person.unread && styles.unreadMessage,
                  ]}
                  numberOfLines={1}
                >
                  {person.message}
                </Text>

                <Text style={styles.messageTime}>
                  {' · '}{person.time}
                </Text>
              </View>
            </View>

            {person.unread && (
              <View style={styles.unreadDot} />
            )}

            <TouchableOpacity>
              <Ionicons
                name="camera-outline"
                size={24}
                color="#A8A8A8"
              />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {filteredConversations.length === 0 && (
          <Text style={styles.emptyText}>
            No conversations found.
          </Text>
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
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitle: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },

  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchContainer: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  searchBar: {
    height: 42,
    backgroundColor: '#262626',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  searchInput: {
    flex: 1,
    color: 'white',
    fontSize: 14,
    marginLeft: 9,
  },

  notesSection: {
    paddingTop: 35,
    paddingBottom: 18,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 15,
  },

  noteItem: {
    width: 83,
    alignItems: 'center',
    marginHorizontal: 5,
    paddingTop: 12,
  },

  noteImageContainer: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#262626',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noteImage: {
    width: 66,
    height: 66,
    borderRadius: 33,
  },

  addNote: {
    position: 'absolute',
    bottom: 0,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0095F6',
    borderWidth: 2,
    borderColor: '#090D12',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noteText: {
    position: 'absolute',
    top: 5,
    backgroundColor: '#262626',
    color: 'white',
    fontSize: 9,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 9,
    overflow: 'hidden',
    maxWidth: 78,
  },

  noteUsername: {
    color: '#A8A8A8',
    fontSize: 10,
    marginTop: 7,
  },

  messageTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
  },

  requestsText: {
    color: '#3797F0',
    fontSize: 13,
    fontWeight: '600',
    paddingHorizontal: 16,
    marginBottom: 15,
  },

  conversation: {
    minHeight: 78,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileContainer: {
    position: 'relative',
  },

  profileImage: {
    width: 55,
    height: 55,
    borderRadius: 28,
  },

  activeDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: '#4CD964',
    borderWidth: 2,
    borderColor: '#090D12',
  },

  conversationInfo: {
    flex: 1,
    marginLeft: 12,
  },

  username: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 5,
  },

  messagePreview: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  messageText: {
    color: '#A8A8A8',
    fontSize: 12,
    flexShrink: 1,
  },

  unreadMessage: {
    color: 'white',
    fontWeight: 'bold',
  },

  messageTime: {
    color: '#888888',
    fontSize: 11,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3797F0',
    marginHorizontal: 12,
  },

  emptyText: {
    color: '#A8A8A8',
    textAlign: 'center',
    marginTop: 40,
  },
});
