import Header from '../../components/Header';
import Title from '../../components/TitleSection';
import WideSaveButton from '../../components/wideSaveButton';
import MobileStyles from '../../Stylesheets/SettingsStylesheet';
import webStyles from '../../Stylesheets/WebSettingStylesheet';
import { Ionicons, Octicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';



const settings = () => {
  const inset = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(true);




    const styles = Platform.OS === 'web' ? webStyles : MobileStyles;


const isWeb = Platform.OS === 'web' || Platform.OS === 'windows' || Platform.OS === 'macos';



  if (Platform.OS === 'web') {
    
    return (
          <View style={{ paddingTop: inset.top, paddingBottom: inset.bottom, flex: 1 }}>
      <Header />
      <ScrollView 
      showsVerticalScrollIndicator={false}
      style={webStyles.scroll}>
        <View style={webStyles.container}>
          <Title titleText="Settings" titleSubtext="Customize your Wallpaper Studio experience" />

          
          <View style={[webStyles.card, isWeb && webStyles.cardRow]}>

            <View style={webStyles.leftSection}>
              <Text style={webStyles.cardTitle}>Wallpaper Setup</Text>
              <Text style={webStyles.cardSubtitle}>
                Configure your wallpaper settings and enable auto-rotation.
              </Text>

              <View style={webStyles.sectionContainer}>
                <Text style={webStyles.label}>Image Quality</Text>
                <TouchableOpacity activeOpacity={0.7} style={webStyles.dropdown}>
                  <Text style={webStyles.dropdownText}>High (Best Quality)</Text>
                  <Ionicons name="chevron-down-outline" size={18} color="#111" />
                </TouchableOpacity>
              </View>

              <View style={webStyles.sectionContainer}>
                <View style={webStyles.toggleRow}>
                  <Text style={webStyles.label}>Notification</Text>
                  <Switch
                    trackColor={{ false: '#D9D9D9', true: '#FECF65' }}
                    thumbColor="#fff"
                    value={notifications}
                    onValueChange={setNotifications}
                  />
                </View>
                <Text style={webStyles.smallText}>
                  Get notified about new wallpapers and updates
                </Text>
              </View>

              <View style={webStyles.buttonRow}>
               
                <TouchableOpacity 
                style={webStyles.settingBtn2}
                onPress={() => alert('SetUp Canceled')}>
                  <Text>
                    Cancel
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                style={webStyles.settingBtn}
                onPress={() => alert('Settings Saved')}>
                  <Text>
                    Save Settings
                  </Text>
                </TouchableOpacity>
              
              </View>
            </View>

            <View style={webStyles.phoneContainer}>
              <View style={webStyles.phone}>
                <View style={webStyles.notch} />
                <View style={webStyles.phoneContent}>
                  <View style={webStyles.statusCircle}>
                    <View style={webStyles.connectedDevice}>
                      <Octicons name="link" size={16} color="#0c6624ff" />
                      <Text style={webStyles.statusText}>Connected to device</Text>
                    </View>
                  </View>
                  <Text style={webStyles.actionText}>Click to disconnect</Text>
                </View>
              </View>
            </View>

          </View>
        </View>
      </ScrollView>
    </View>

    );
  }


  return (
    <View 
      style={{
        paddingTop: inset.top, 
        paddingBottom: inset.bottom
      }}
    >
      <Header />

      <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        <Title
          titleText='Settings'
          titleSubtext='Customize your Wallpaper Studio experience'
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Wallpaper Setup</Text>
          <Text style={styles.cardSubtitle}>
            Configure your wallpaper settings and enable auto-rotation.
          </Text>

         
          <View style={styles.sectionContainer}>
           <Text style={styles.label}>Image Quality</Text>
              <TouchableOpacity activeOpacity={0.2} style={styles.dropdown}>
              <Text style={styles.dropdownText}>
                High (Best Quality)
              </Text>
              <Ionicons name="chevron-down-outline" size={18} color="#111" />
            </TouchableOpacity>

          </View>

          
          <View style={styles.sectionContainer}>
            <View style={styles.toggleRow}>
              <Text style={styles.label}>Notification</Text>

              <Switch
                trackColor={{ false: '#D9D9D9', true: '#FECF65' }}
                thumbColor="#fff"
                value={notifications}
                onValueChange={setNotifications}
              />
            </View>

            <Text style={styles.smallText}>
              Get notified about new wallpapers and updates
            </Text>
          </View>

          <View style={{marginTop: 17}}/>


          <WideSaveButton
            buttonText="Cancel"
            backgroundColor="#f0f0f0"
            textColor="#000"
            borderColor="#9999999f"
          />

          <View style={{marginTop: 12}}/>

          <WideSaveButton
            buttonText="Save Settings"
            backgroundColor="#ffa500"
            borderColor="#ffa500"
            textColor="#fff"
            onPress={() => alert('Settings Saved')}
          />


        <View style={MobileStyles.phoneContainer}>
          <View style={MobileStyles.phone}>
            <View style={MobileStyles.notch} />
            <View style={MobileStyles.phoneContent}>
              <View
                style={
                  MobileStyles.statusCircle
                }
              >
                <View style={MobileStyles.connectedDevice}>
                  <Octicons name="link" size={16} color="#0c6624ff"  />
                <Text style={MobileStyles.statusText}>
                   Connected to device
                </Text>
                </View>

              </View>
              <Text style={MobileStyles.actionText}>
                Click to disconnect
              </Text>
            </View>
          </View>
        </View>
        </View>

      </View>
      </ScrollView>
    </View>
  )
}

export default settings