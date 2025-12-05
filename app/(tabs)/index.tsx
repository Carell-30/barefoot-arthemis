import { useCart } from '@/context/CartContext';
import { auth } from '@/firebase';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount } = useCart();
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      // Get the part before @ in email or display name
      const name = user.displayName || user.email?.split('@')[0] || 'User';
      setUserName(name);
    }
  }, []);

  const categories = [
    { id: 1, name: 'Foods', color: '#B8E986', emoji: '🦴', gradient: ['#B8E986', '#8FD14F'] },
    { id: 2, name: 'Toys', color: '#FFE66D', emoji: '🧸', gradient: ['#FFE66D', '#FFD93D'] },
    { id: 3, name: 'Accessories', color: '#C4C4C4', emoji: '🎾', gradient: ['#C4C4C4', '#A8A8A8'] },
    { id: 4, name: 'Clothes', color: '#A8E6CF', emoji: '👕', gradient: ['#A8E6CF', '#7ECDB4'] },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Pink Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.menuButton}>
              <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.settingsButton} onPress={() => router.push('/profile')}>
                <Text style={styles.settingsIcon}>⚙️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cartButton} onPress={() => router.push('/cart')}>
                <Text style={styles.cartIcon}>🛒</Text>
                <Text style={styles.cartText}>Cart</Text>
                {getCartCount() > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{getCartCount()}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>Hello {userName}</Text>
            <Text style={styles.tagline}>Shop Everything Your Pet Needs</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Somthing Here...."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.searchIcon}>
            <Text style={styles.searchIconText}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Category Grid */}
        <View style={styles.categoriesContainer}>
          {/* First Row */}
          <View style={styles.categoryRow}>
            {/* Foods - Top Left */}
            <TouchableOpacity 
              style={[styles.categoryCard, { backgroundColor: categories[0].color }]}
              onPress={() => router.push('/products?category=Foods')}>
              <View style={styles.categoryLabel}>
                <Text style={styles.categoryName}>{categories[0].name}</Text>
              </View>
              <View style={styles.categoryImageContainer}>
                {/* Pet Food Bag */}
                <View style={styles.foodBag}>
                  <View style={styles.foodBagTop} />
                  <View style={styles.foodBagBody}>
                    <View style={styles.boneIcon}>
                      <View style={styles.boneLeft} />
                      <View style={styles.boneMiddle} />
                      <View style={styles.boneRight} />
                    </View>
                  </View>
                  <View style={styles.foodBagBottom} />
                </View>
              </View>
            </TouchableOpacity>

            {/* Toys - Top Right */}
            <TouchableOpacity 
              style={[styles.categoryCard, { backgroundColor: categories[1].color }]}
              onPress={() => router.push('/products?category=Toys')}>
              <View style={styles.categoryLabel}>
                <Text style={styles.categoryName}>{categories[1].name}</Text>
              </View>
              <View style={styles.categoryImageContainer}>
                {/* Cat with toy */}
                <View style={styles.catWithToy}>
                  <View style={styles.catBody} />
                  <View style={styles.catHead}>
                    <View style={styles.catEarLeft} />
                    <View style={styles.catEarRight} />
                    <View style={styles.catEyeLeft} />
                    <View style={styles.catEyeRight} />
                    <View style={styles.catWhiskerLeft} />
                    <View style={styles.catWhiskerRight} />
                  </View>
                  <View style={styles.toyBall} />
                  <View style={styles.toyBird}>
                    <View style={styles.birdBody} />
                    <View style={styles.birdWing} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Second Row */}
          <View style={styles.categoryRow}>
            {/* Accessories - Bottom Left */}
            <TouchableOpacity 
              style={[styles.categoryCard, { backgroundColor: categories[2].color }]}
              onPress={() => router.push('/products?category=Accessories')}>
              <View style={styles.categoryLabel}>
                <Text style={styles.categoryName}>{categories[2].name}</Text>
              </View>
              <View style={styles.categoryImageContainer}>
                {/* Dog with collar accessory */}
                <View style={styles.dogWithCollar}>
                  <View style={styles.dogBodyWhite} />
                  <View style={styles.dogHeadWhite}>
                    <View style={styles.dogEarLeftWhite} />
                    <View style={styles.dogEarRightWhite} />
                    <View style={styles.dogEyeLeftWhite} />
                    <View style={styles.dogEyeRightWhite} />
                    <View style={styles.dogNoseWhite} />
                  </View>
                  <View style={styles.dogCollar} />
                  <View style={styles.dogCollarTag} />
                  <View style={styles.dogShadow} />
                </View>
              </View>
            </TouchableOpacity>

            {/* Clothes - Bottom Right */}
            <TouchableOpacity 
              style={[styles.categoryCard, { backgroundColor: categories[3].color }]}
              onPress={() => router.push('/products?category=Clothes')}>
              <View style={styles.categoryLabel}>
                <Text style={styles.categoryName}>{categories[3].name}</Text>
              </View>
              <View style={styles.categoryImageContainer}>
                {/* Bear with clothes */}
                <View style={styles.bearWithClothes}>
                  <View style={styles.bearBody} />
                  <View style={styles.bearHead}>
                    <View style={styles.bearEarLeft} />
                    <View style={styles.bearEarRight} />
                    <View style={styles.bearSnout} />
                    <View style={styles.bearEyeLeft} />
                    <View style={styles.bearEyeRight} />
                    <View style={styles.bearNose} />
                  </View>
                  <View style={styles.bearShirt}>
                    <View style={styles.shirtCollar} />
                  </View>
                  <View style={styles.bearShadow} />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FF8C42',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  menuButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: '#FFF',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  settingsButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  settingsIcon: {
    fontSize: 22,
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 5,
    position: 'relative',
  },
  cartIcon: {
    fontSize: 20,
  },
  cartText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: '#FF8C42',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  cartBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  greetingContainer: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFF',
    marginBottom: 5,
  },
  tagline: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    fontStyle: 'italic',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  searchIcon: {
    marginLeft: 10,
  },
  searchIconText: {
    fontSize: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 15,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  categoryCard: {
    flex: 1,
    borderRadius: 20,
    padding: 15,
    height: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  categoryLabel: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  categoryImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Foods - Pet Food Bag
  foodBag: {
    alignItems: 'center',
  },
  foodBagTop: {
    width: 60,
    height: 20,
    backgroundColor: '#D32F2F',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  foodBagBody: {
    width: 70,
    height: 60,
    backgroundColor: '#FF9800',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  foodBagBottom: {
    width: 70,
    height: 15,
    backgroundColor: '#F57C00',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopWidth: 3,
    borderTopColor: '#E65100',
  },
  boneIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  boneLeft: {
    width: 12,
    height: 12,
    backgroundColor: '#FFF',
    borderRadius: 6,
  },
  boneMiddle: {
    width: 20,
    height: 8,
    backgroundColor: '#FFF',
    marginHorizontal: -3,
  },
  boneRight: {
    width: 12,
    height: 12,
    backgroundColor: '#FFF',
    borderRadius: 6,
  },
  // Toys - Cat with toy
  catWithToy: {
    position: 'relative',
    width: 100,
    height: 120,
  },
  catBody: {
    width: 50,
    height: 45,
    backgroundColor: '#FFD93D',
    borderRadius: 25,
    position: 'absolute',
    bottom: 20,
    left: 10,
  },
  catHead: {
    width: 45,
    height: 40,
    backgroundColor: '#FFD93D',
    borderRadius: 20,
    position: 'absolute',
    top: 25,
    left: 12,
  },
  catEarLeft: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 15,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#FFD93D',
    position: 'absolute',
    top: -12,
    left: 5,
  },
  catEarRight: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 15,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#FFD93D',
    position: 'absolute',
    top: -12,
    right: 5,
  },
  catEyeLeft: {
    width: 6,
    height: 8,
    backgroundColor: '#000',
    borderRadius: 3,
    position: 'absolute',
    top: 12,
    left: 10,
  },
  catEyeRight: {
    width: 6,
    height: 8,
    backgroundColor: '#000',
    borderRadius: 3,
    position: 'absolute',
    top: 12,
    right: 10,
  },
  catWhiskerLeft: {
    width: 15,
    height: 2,
    backgroundColor: '#000',
    position: 'absolute',
    left: -8,
    top: 18,
  },
  catWhiskerRight: {
    width: 15,
    height: 2,
    backgroundColor: '#000',
    position: 'absolute',
    right: -8,
    top: 18,
  },
  toyBall: {
    width: 35,
    height: 35,
    backgroundColor: '#FFB74D',
    borderRadius: 17.5,
    position: 'absolute',
    bottom: 15,
    left: 50,
    borderWidth: 2,
    borderColor: '#FF9800',
  },
  toyBird: {
    position: 'absolute',
    bottom: 35,
    right: 10,
  },
  birdBody: {
    width: 25,
    height: 20,
    backgroundColor: '#4FC3F7',
    borderRadius: 10,
  },
  birdWing: {
    width: 15,
    height: 12,
    backgroundColor: '#29B6F6',
    borderRadius: 8,
    position: 'absolute',
    right: -8,
    top: 4,
  },
  // Accessories - Dog with collar
  dogWithCollar: {
    position: 'relative',
    width: 90,
    height: 100,
  },
  dogBodyWhite: {
    width: 45,
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 25,
    position: 'absolute',
    bottom: 15,
    left: 22,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  dogHeadWhite: {
    width: 50,
    height: 45,
    backgroundColor: '#FFF',
    borderRadius: 25,
    position: 'absolute',
    top: 15,
    left: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  dogEarLeftWhite: {
    width: 18,
    height: 25,
    backgroundColor: '#FFB74D',
    borderRadius: 10,
    position: 'absolute',
    left: -5,
    top: 8,
  },
  dogEarRightWhite: {
    width: 18,
    height: 25,
    backgroundColor: '#FFB74D',
    borderRadius: 10,
    position: 'absolute',
    right: -5,
    top: 8,
  },
  dogEyeLeftWhite: {
    width: 7,
    height: 7,
    backgroundColor: '#000',
    borderRadius: 3.5,
    position: 'absolute',
    left: 12,
    top: 18,
  },
  dogEyeRightWhite: {
    width: 7,
    height: 7,
    backgroundColor: '#000',
    borderRadius: 3.5,
    position: 'absolute',
    right: 12,
    top: 18,
  },
  dogNoseWhite: {
    width: 10,
    height: 8,
    backgroundColor: '#000',
    borderRadius: 5,
    position: 'absolute',
    left: 20,
    bottom: 8,
  },
  dogCollar: {
    width: 55,
    height: 12,
    backgroundColor: '#FF6B6B',
    position: 'absolute',
    top: 58,
    left: 17,
    borderRadius: 6,
  },
  dogCollarTag: {
    width: 12,
    height: 15,
    backgroundColor: '#2196F3',
    borderRadius: 2,
    position: 'absolute',
    top: 55,
    right: 25,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  dogShadow: {
    width: 60,
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 30,
    position: 'absolute',
    bottom: 5,
    left: 15,
  },
  // Clothes - Bear with shirt
  bearWithClothes: {
    position: 'relative',
    width: 90,
    height: 110,
  },
  bearBody: {
    width: 50,
    height: 55,
    backgroundColor: '#FFCC80',
    borderRadius: 25,
    position: 'absolute',
    bottom: 10,
    left: 20,
  },
  bearHead: {
    width: 50,
    height: 50,
    backgroundColor: '#FFCC80',
    borderRadius: 25,
    position: 'absolute',
    top: 10,
    left: 20,
  },
  bearEarLeft: {
    width: 15,
    height: 15,
    backgroundColor: '#FFCC80',
    borderRadius: 7.5,
    position: 'absolute',
    left: 2,
    top: -5,
  },
  bearEarRight: {
    width: 15,
    height: 15,
    backgroundColor: '#FFCC80',
    borderRadius: 7.5,
    position: 'absolute',
    right: 2,
    top: -5,
  },
  bearSnout: {
    width: 25,
    height: 20,
    backgroundColor: '#FFE0B2',
    borderRadius: 12,
    position: 'absolute',
    bottom: 8,
    left: 12.5,
  },
  bearEyeLeft: {
    width: 6,
    height: 6,
    backgroundColor: '#000',
    borderRadius: 3,
    position: 'absolute',
    left: 12,
    top: 18,
  },
  bearEyeRight: {
    width: 6,
    height: 6,
    backgroundColor: '#000',
    borderRadius: 3,
    position: 'absolute',
    right: 12,
    top: 18,
  },
  bearNose: {
    width: 8,
    height: 6,
    backgroundColor: '#000',
    borderRadius: 4,
    position: 'absolute',
    bottom: 12,
    left: 21,
  },
  bearShirt: {
    width: 50,
    height: 40,
    backgroundColor: '#FF4081',
    position: 'absolute',
    bottom: 15,
    left: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  shirtCollar: {
    width: 30,
    height: 8,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    position: 'absolute',
    top: 0,
    left: 10,
  },
  bearShadow: {
    width: 60,
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 30,
    position: 'absolute',
    bottom: 2,
    left: 15,
  },
});
