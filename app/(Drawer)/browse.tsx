import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from '@expo-google-fonts/poppins';

import Header from '../../components/Header';
import Title from '../../components/TitleSection';
import CategoryCard from '../../components/CategoryCard';
import CategoryCardList from '../../components/CategoryCardList';
import { CATEGORIES, SPECS } from '../../constants/Specifications';
import styles, { wp, hp } from '../../Stylesheets/BrowseCategoryStylesheet';
import { Text } from 'react-native';

export default function BrowseCategoryScreen() {
  const insets = useSafeAreaInsets();
  const [isGrid, setIsGrid] = useState<boolean>(true);

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={[styles.center, { flex: 1, backgroundColor: SPECS.colors.bg }]}>
        <ActivityIndicator size="large" color="#FF6A88" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.root,
        { paddingTop: insets.top, backgroundColor: SPECS.colors.bg },
      ]}
    >
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContainer,
          Platform.OS === 'web' && styles.webScrollContainer,
        ]}
      >
        <View style={styles.bodyContent}>
          {fontsLoaded ? (
            <Title
              titleText="Browse Categories"
              titleSubtext="Explore our curated collection of stunning wallpapers"
            />

          ): (
             <Text style={{ 
              color: SPECS.colors.muted, 
              fontSize: 18 
              }}
            >
                Loading...
            </Text>
          )}

          <View style={styles.ViewType}>
            <View style={styles.ViewTypeArrangement}>
              <TouchableOpacity onPress={() => setIsGrid(true)}>
                <Ionicons
                  name="grid-outline"
                  size={Platform.OS === 'web' ? 22 : wp(5.5)}
                  color={isGrid ? '#FFA821' : SPECS.colors.muted}
                />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setIsGrid(false)}>
                <FontAwesome6
                  name="list-ul"
                  size={Platform.OS === 'web' ? 22 : wp(5.5)}
                  color={!isGrid ? '#FFA821' : SPECS.colors.muted}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={[
              isGrid ? styles.gridContainer : styles.listContainer,
              Platform.OS === 'web' && styles.webGrid,
            ]}
          >
            {CATEGORIES.map((item, index) =>
              isGrid ? (
                <CategoryCard
                  key={item.id}
                  index={index}
                  title={item.title}
                  subtitle={item.subtitle}
                  count={item.count}
                  image={item.image}
                  onPress={() =>
                    router.push({
                      pathname: '/category',
                      params: { name: item.title },
                    })
                  }
                />
              ) : (
                <CategoryCardList
                  key={item.id}
                  index={index}
                  title={item.title}
                  subtitle={item.subtitle}
                  count={item.count}
                  image={item.image}
                  onPress={() =>
                    router.push({
                      pathname: '/category',
                      params: { name: item.title },
                    })
                  }
                />
              )
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
