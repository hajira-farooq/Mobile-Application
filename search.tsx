
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;
const imageSize = (screenWidth - 6) / 3;

// EXPLORE IMAGES
const exploreImages = [
  {
    id: '1',
    image: require('../../assets/images/leonPost.jpg'),
  },
  {
    id: '2',
    image: require('../../assets/images/sukunaPost.jpg'),
  },
  {
    id: '3',
    image: require('../../assets/images/adaPost.jpg'),
  },
  {
    id: '4',
    image: require('../../assets/images/leonPfp.jpg'),
  },
  {
    id: '5',
    image: require('../../assets/images/sukunaPfp.jpg'),
  },
  {
    id: '6',
    image: require('../../assets/images/adaPfp.jpg'),
  },
  {
    id: '7',
    image: require('../../assets/images/nailPfp.jpg'),
  },
  {
    id: '8',
    image: require('../../assets/images/leonPost.jpg'),
  },
  {
    id: '9',
    image: require('../../assets/images/sukunaPost.jpg'),
  },
  {
    id: '10',
    image: require('../../assets/images/adaPost.jpg'),
  },
  {
    id: '11',
    image: require('../../assets/images/myPfp.jpg'),
  },
  {
    id: '12',
    image: require('../../assets/images/leonPfp.jpg'),
  },
];

export default function SearchScreen() {
  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* SEARCH BAR */}
      <View style={styles.searchHeader}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={21}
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
                size={19}
                color="#A8A8A8"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* EXPLORE GRID */}
        <View style={styles.grid}>
          {exploreImages.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridItem}
              activeOpacity={0.85}
            >
              <Image
                source={item.image}
                style={styles.gridImage}
                resizeMode="cover"
              />

              <View style={styles.imageOverlay}>
                <Ionicons
                  name="heart"
                  size={16}
                  color="white"
                />
                <Text style={styles.imageLikes}>
                  {Math.floor(1000 + Math.random() * 9000)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D12',
  },

  searchHeader: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 12,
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
    fontSize: 15,
    marginLeft: 9,
    paddingVertical: 0,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },

  gridItem: {
  width: imageSize,
  height: imageSize * 1.45,
  backgroundColor: '#222222',
},

  gridImage: {
    width: '100%',
    height: '100%',
  },

  imageOverlay: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.85,
  },

  imageLikes: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
