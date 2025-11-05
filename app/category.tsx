import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import WallpaperModal from '../components/myModal';
import SingleCategory from '../components/SingleCategory';
import WebCategoryPreview from '../components/WebCategoryPreview';

import Header from '../components/Header';
import { ABSTRACT, CITYSCAPES, NATURE, SavedWallpaper } from '../constants/Specifications';
import styles from '../Stylesheets/CategoryScreen';
import { WallpaperCardProps } from '../type';

const Categories = () => {
  const { name } = useLocalSearchParams<{ name?: string }>();
  const categoryName = name?.toUpperCase() || 'NATURE';
  const inset = useSafeAreaInsets();
  const router = useRouter();

  const [selected, setSelected] = useState<WallpaperCardProps | null>(null);
  const toastAnim = useRef(new Animated.Value(0));

  const categoryMap: Record<string, any> = { NATURE, ABSTRACT, CITYSCAPES };
  const data = categoryMap[categoryName] || NATURE;

  const saveAsFaveTask = () => {
    if (!selected) return;
    const alreadySaved = SavedWallpaper.some(
      (item) => item.id && item.title === selected.id && selected.title
    );

    if (alreadySaved) return alert('Wallpaper already exists in Favorites');
    SavedWallpaper.push({ ...selected, liked: true });
    router.push('/(Drawer)/favourites');
  };

  return (
  <View style={[styles.container, { paddingTop: inset.top, paddingBottom: inset.bottom }]}>
    
    <Header disable={true}/>
    

    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backarrowSection}>
        <Ionicons name="arrow-back" size={18} color="#111" />
        <Text style={styles.backText}>Back to Categories</Text>
      </TouchableOpacity>

        <Text style={styles.heading}>{name}</Text>
    </View>


    {Platform.OS === 'web' ? (
      <ScrollView
        style={styles.webScrollContainer}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.webSplitContainer}>
          <View style={styles.leftPane}>
            <FlatList
              data={data}
              keyExtractor={(item) => item.id}
              numColumns={3}
              columnWrapperStyle={styles.columnWrapper}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <SingleCategory
                  id={item.id}
                  image={item.image}
                  title={item.title}
                  liked={item.liked}
                  inSplitView={true}
                  onPress={() => setSelected(item)}
                />
              )}
            />
          </View>

        
          <View style={styles.rightPane}>
            {selected ? (
              <WebCategoryPreview
                selected={selected}
                onClose={()=> setSelected(null)}
                onSaveFavorite={saveAsFaveTask}
                onSetWallpaper={() => alert('Wallpaper set successfully')}
              />
            ) : (
              <View style={styles.emptyPreview}>
                <Text style={styles.emptyText}>Select a wallpaper to preview</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    ) : (
      
      <View style={styles.contentContainer}>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <SingleCategory
              id={item.id}
              image={item.image}
              title={item.title}
              liked={item.liked}
              onPress={() => setSelected(item)}
            />
          )}
        />

        {selected && (
          <WallpaperModal
            selected={selected}
            setSelected={setSelected}
            onSaveFavorite={saveAsFaveTask}
            onSetWallpaper={(item) => alert('Wallpaper set successfully')}
          />
        )}

      </View>
    )}
  </View>
);
};

export default Categories;
