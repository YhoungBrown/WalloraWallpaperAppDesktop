import React from "react";
import { View, Text, Image, TouchableOpacity, Platform } from "react-native";
import { Ionicons, MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Clipboard from "expo-clipboard";

import styles from "../Stylesheets/WebCategoryPreviewStylesheet";
import WideSaveButton from "../components/wideSaveButton";
import { WebCategoryPreviewProps } from "../type";
import { SPECS } from "../constants/Specifications";

const WebCategoryPreview = ({
  selected,
  onSaveFavorite,
  onClose,
  onSetWallpaper,
}: WebCategoryPreviewProps) => {
  if (Platform.OS !== "web" || !selected) return null;

  return (
    <View style={styles.container}>
   
      <View style={styles.header}>
        <Text style={styles.previewTitle}>Preview</Text>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close-outline" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <View style={styles.contentRow}>
    
        <View style={styles.textSection}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.name}>{selected.title}</Text>

          <Text style={styles.label}>Tags</Text>
          <View style={styles.tagRow}>
            <View style={styles.tag}><Text style={styles.tagText}>Nature</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Ambience</Text></View>
            <View style={styles.tag}><Text style={styles.tagText}>Flowers</Text></View>
          </View>

          <Text style={styles.label}>Description</Text>
          <View style={styles.descContainer}>
            <Text style={styles.descText}>
              Discover the pure beauty of “{selected.title}” your gateway to freshness.
              Add this unique collection to elevate your senses and transform your screen
              into the symphony of nature.
            </Text>
            <LinearGradient colors={['transparent', '#fff']} style={styles.textFade} pointerEvents="none" />
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={async () => {
                await Clipboard.setStringAsync("https://example.com/" + selected.title);
              }}
            >
              <Octicons name="link" size={18} color="#111" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <MaterialCommunityIcons name="arrow-collapse" size={18} color="#111" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="settings-outline" size={18} color="#111" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.imageContainer}>
          <Image source={selected.image} style={styles.previewImage} resizeMode="cover" />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.3)"]}
            style={styles.imageOverlay}
          />
        </View>
      </View>

      
      <View style={styles.buttonRow}>

        <TouchableOpacity 
          style={styles.settingBtn2}
          onPress={() => onSaveFavorite && selected && onSaveFavorite(selected)}>
             <Ionicons name= "heart-outline" size={22} color={"#000"} />
              <Text style={{marginLeft: 5}}>
                 Save to Favourites
              </Text>
        </TouchableOpacity>

        <TouchableOpacity 
            onPress={() => onSetWallpaper && selected && onSetWallpaper(selected)}
            style={styles.settingBtn}
        >
          <Ionicons name="image-outline" size={22} color={"#fff"} />
            <Text style={{color: SPECS.colors.whitetext, marginLeft: 5}}>
               Set to wallpaper
            </Text>
        </TouchableOpacity>
</View>

    </View>
  );
};

export default WebCategoryPreview;
