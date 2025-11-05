import styles from '../Stylesheets/HeaderComponentStylesheet';
import { Ionicons } from '@expo/vector-icons';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, TouchableOpacity, View, Platform } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradient, Stop, Text as SvgText } from 'react-native-svg';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { useRouter, usePathname } from 'expo-router';
import { DrawerParamList } from '../type';
import { SPECS } from '../constants/Specifications';

const menuItems = [
  { key: 'home', label: 'Home', icon: 'home-outline', pathname: '/' },
  { key: 'browse', label: 'Browse', icon: 'grid-outline', pathname: '/browse' },
  { key: 'favourites', label: 'Favourites', icon: 'heart-outline', pathname: '/favourites' },
  { key: 'settings', label: 'Settings', icon: 'settings-outline', pathname: '/settings' },
];


type Props = {
  disable?:boolean;
};


const Header = ({disable}:Props) => {

  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.headerRow}>
     
      <View style={styles.logoRow}>
        <View style={styles.logoMark}>
          {Platform.OS === 'web' ? (
            <Svg height={48} width={48} viewBox="0 0 100 100">
            <Defs>
            <SvgGradient id="logoGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#FF9A8B" />
            <Stop offset="1" stopColor="#FF6A88" />
            </SvgGradient>
            </Defs>
            <SvgText
            fill="url(#logoGrad)"
            fontSize="70"
            fontWeight="700"
            fontFamily="Poppins_700Bold"
            x="50%"
            y="70%"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            W
          </SvgText>
          </Svg>
          ) : (
            <MaskedView
              maskElement={<Text style={[styles.logoText, { backgroundColor: 'transparent' }]}>W</Text>}
            >
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                colors={['#FF9A8B', '#FF6A88']}
              >
                <Text style={[styles.logoText, { opacity: 0 }]}>W</Text>
              </LinearGradient>
            </MaskedView>
          )}
        </View>
        <Text style={styles.appName}>Wallpaper Studio</Text>
      </View>

 
     {Platform.OS === 'web' ? (
  <View style={styles.webMenuRow}>
    {menuItems.map((item) => {
      const isActive = pathname === item.pathname;

      return (
        <TouchableOpacity
          key={item.key}
          style={[styles.webMenuItem, isActive && styles.activeMenuItem]}
          onPress={() => router.push(item.pathname as any)}
        >
          <Ionicons
            name={item.icon as any}
            size={20}
            color={isActive ? SPECS.colors.blacktext : SPECS.colors.muted}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[
              styles.webMenuText,
              isActive ? { color: SPECS.colors.blacktext, fontWeight: '600' } : { color: SPECS.colors.muted },
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </View>
) :  !disable && (
  <TouchableOpacity
    style={styles.menuIcon}
    onPress={() => navigation.openDrawer()}
  >
    <Ionicons name="menu" size={28} color="#111" />
  </TouchableOpacity>
)}
    </View>
  );
};

export default Header;
