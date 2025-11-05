import React from 'react';
import { Dimensions, FlatList, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyFavourite from '../../components/EmptyFavourite';
import Header from '../../components/Header';
import SingleCategory from '../../components/SingleCategory';
import Title from '../../components/TitleSection';
import { SavedWallpaper } from '../../constants/Specifications';
import styles from '../../Stylesheets/FavouritesStylesheet';

const Favourites = () => {
  const inset = useSafeAreaInsets();
  const { height } = Dimensions.get('window');



  return (
    <View
      style={{
        flex: 1,
        paddingTop: inset.top,
        paddingBottom: inset.bottom,
      }}
    >
      <Header />

      <View style={styles.container}>

        <Title
          titleText="Saved Wallpapers"
          titleSubtext="Your saved wallpapers collection"
        />

        

        {SavedWallpaper.length > 0 ? (
  Platform.OS === 'web' ? (
    <ScrollView
     style={styles.webScrollContainer}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 60 }}
     showsVerticalScrollIndicator={false}
    >
   <View style={styles.webSplitContainer}>
    <View style={styles.leftPane}>
      <FlatList
        data={SavedWallpaper}
        keyExtractor={(item) => item.id}
        numColumns={6}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
           
             <SingleCategory
               id={item.id}
               image={item.image}
               title={item.title}
               liked={item.liked}
             />
        )}
      />
    </View>
  </View>
</ScrollView>

  ) : (
  
    <FlatList
      data={SavedWallpaper}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: height * 0.05,
      }}
      renderItem={({ item }) => (
        <SingleCategory
          id={item.id}
          image={item.image}
          title={item.title}
          liked={item.liked}
        />
      )}
    />
  )
) : (
  <EmptyFavourite />
)}

      </View>
    </View>
  );
};

export default Favourites;
