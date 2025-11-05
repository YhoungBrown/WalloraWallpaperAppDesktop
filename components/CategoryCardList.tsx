import styles from '../Stylesheets/CategoryCardListStylesheet';
import { CategoryCardProps } from '../type';
import { AnimatePresence, MotiView } from 'moti';
import React from 'react';
import { Image, Text, TouchableOpacity, View, Platform } from 'react-native';

const CategoryCardList = ({ title, subtitle, count, image, index, onPress }: CategoryCardProps) => {
  const delay = 150 * index;

  return (
    <AnimatePresence>
      <MotiView
        from={{ opacity: 0, translateY: 18 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ delay, type: 'timing', duration: 450 }}
        style={styles.cardWrapper}
      >
        <TouchableOpacity
          style={[
            styles.card,
            Platform.OS === 'web' && styles.webCard,
          ]}
          activeOpacity={0.8}
          onPress={onPress}
        >
          <View
            style={[
            styles.cardContentContainer,
            Platform.OS === "web" && styles.webCardContentContainer,
            ]}
          >
           <Image
            source={{ uri: image }}
            style={[
            styles.cardImage,
            Platform.OS === "web" && styles.webCardImage,
            ]}
            resizeMode="cover"
          />
            <View
              style={[
                styles.cardContent,
                Platform.OS === "web" && styles.webCardContent,
              ]}
            >
              <Text
                style={[
                  styles.cardTitle,
                  Platform.OS === "web" && styles.webCardTitle,
                ]}
                numberOfLines={1}
              >
               {title}
              </Text>
              <Text
                style={[
                  styles.cardSubtitle,
                  Platform.OS === "web" && styles.webCardSubtitle,
                ]}
                numberOfLines={2}
              >
                {subtitle}
              </Text>
              <View
                style={[
                  styles.badge,
                  Platform.OS === "web" && styles.webBadge,
                ]}
              >
              <Text
                style={[
                  styles.badgeText,
                  Platform.OS === "web" && styles.webBadgeText,
                ]}
              >
                {count} wallpapers
              </Text>
            </View>
          </View>
        </View>

        </TouchableOpacity>
      </MotiView>
    </AnimatePresence>
  );
};

export default CategoryCardList;
