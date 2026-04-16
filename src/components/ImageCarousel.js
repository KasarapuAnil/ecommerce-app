import React, { useRef, useEffect, useState } from "react";
import { 
  View, 
  FlatList, 
  Image, 
  Dimensions, 
  StyleSheet, 
  Animated 
} from "react-native";
import { THEME } from "../constants/theme";

const { width } = Dimensions.get("window");

const ImageCarousel = ({ images, autoPlay = true }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);
  
  useEffect(() => {
    if (autoPlay && images && images.length > 1) {
      const interval = setInterval(() => {
        const nextIndex = (activeIndex + 1) % images.length;
        setActiveIndex(nextIndex);
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [activeIndex, images, autoPlay]);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        renderItem={({ item }) => (
          <Image 
            source={{ uri: item }} 
            style={styles.image} 
            resizeMode="cover"
          />
        )}
      />
      <View style={styles.pagination}>
        {images.map((_, i) => (
          <View 
            key={i} 
            style={[
              styles.dot,
              activeIndex === i && styles.activeDot
            ]} 
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: "100%",
  },
  image: {
    width: width,
    height: 300,
  },
  pagination: {
    position: "absolute",
    bottom: 16,
    flexDirection: "row",
    alignSelf: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.5)",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: THEME.colors.white,
    width: 20,
  },
});

export default ImageCarousel;
