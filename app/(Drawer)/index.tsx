import React from 'react';
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePathname, useRouter } from 'expo-router';
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from '@expo-google-fonts/poppins';

import styles from '../../Stylesheets/HomeScreenStylesheet';
import CategoryCard from '../../components/CategoryCard';
import Header from '../../components/Header';
import Title from '../../components/TitleSection';
import { CATEGORIES, SPECS } from '../../constants/Specifications';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={[styles.center, { flex: 1, backgroundColor: SPECS.colors.bg }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const HomeCategory = Platform.OS === 'web' ? CATEGORIES.slice(0, 6) : CATEGORIES.slice(0, 3);

  return (
    <View
      style={[
        styles.root,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <Header />

    
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === 'web' ? 110 : 60 }, 
        ]}
        showsVerticalScrollIndicator={false}
      >
        {Platform.OS === 'web' ? (
          <Title
          titleText="Discover Beautiful Wallpapers"
          titleSubtext={"Discover curated collections of stunning wallpapers. Browse  \n category, preview in full-screen, and set your favorites."}
        />
        ): (
          <Title
          titleText="Discover Beautiful Wallpapers"
          titleSubtext="Discover curated collections of stunning wallpapers. Browse category, preview in full-screen, and set your favorites."
        />
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={() => {
              router.push('./(Drawer)/browse');
            }}
            key={`seeall-${pathname}`}
          >
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.list, Platform.OS === 'web' && styles.webList]}>
          {HomeCategory.map((c, idx) => (
            <CategoryCard
              key={c.id}
              index={idx}
              title={c.title}
              subtitle={c.subtitle}
              count={c.count}
              image={c.image}
              onPress={() => {
                router.push('./(Drawer)/browse');
              }}
            />
          ))}

          <View style={{ height: Platform.OS === 'web' ? 160 : 40 }} />
        </View>
      </ScrollView>
    </View>
  );
}
