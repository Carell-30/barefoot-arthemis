import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

export default function ProductSkeleton() {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <View style={styles.card}>
        <View style={styles.imageBox} />
        <View style={styles.content}>
          <View style={styles.titleLine} />
          <View style={styles.descLine} />
          <View style={styles.priceLine} />
          <View style={styles.buttonBox} />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageBox: {
    width: 80,
    height: 80,
    backgroundColor: '#E0E0E0',
    borderRadius: 12,
    marginBottom: 12,
    alignSelf: 'center',
  },
  content: {
    gap: 8,
  },
  titleLine: {
    height: 20,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    width: '70%',
  },
  descLine: {
    height: 14,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    width: '90%',
  },
  priceLine: {
    height: 18,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    width: '40%',
    marginTop: 4,
  },
  buttonBox: {
    height: 45,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    marginTop: 8,
  },
});
