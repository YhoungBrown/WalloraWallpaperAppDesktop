import React from 'react';
import { Platform, Text, View } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, LinearGradient as SvgGradient, Stop, Text as SvgText } from 'react-native-svg';

import styles from '../Stylesheets/TitleSectionStylesheet';
import { TitleTextProps } from '../type';

const Title = ({ titleText, titleSubtext }: TitleTextProps) => {
  

  if (Platform.OS === 'web') {
    return (
      <View style={styles.titleBlock}>
        <Svg height="80" width="100%">
          <Defs>
            <SvgGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#ffa821" />   
              <Stop offset="0" stopColor="#ffa821" />   
              <Stop offset="0" stopColor="#ffa821" />   
              <Stop offset="0.25" stopColor="#FF9A8B" />
              <Stop offset="0.5" stopColor="#FF6A88" />
              <Stop offset="1" stopColor="#FF6A88" />    
            </SvgGradient>
          </Defs>

          <SvgText
            fill="url(#grad)"
            fontSize={32}
            fontFamily="Poppins_700Bold"
            x="10"
            y="40"
          >
            {titleText}
          </SvgText>
        </Svg>

        {titleSubtext ? (
          <Text style={[styles.subtitleText, {marginTop: -20, marginLeft: 12, flexWrap: 'wrap', fontSize: 18}]}>{titleSubtext}</Text>
        ) : null}
      </View>
    );
  }

  
  return (
    <View style={styles.titleBlock}>
      <MaskedView maskElement={<Text style={styles.titleText}>{titleText}</Text>}>
        <LinearGradient
          start={[0, 0]}
          end={[1, 0]}
          colors={[
            '#ffa821',
            '#ffa821',
            '#FF9A8B',
            '#FF9A8B',
            '#FF6A88',
            '#FF6A88',
            '#FF6A88',
            '#FF6A88',
          ]}
        >
          <Text style={[styles.titleText, { opacity: 0 }]}>{titleText}</Text>
        </LinearGradient>
      </MaskedView>

      {titleSubtext ? (
        <Text style={styles.subtitleText}>{titleSubtext}</Text>
      ) : null}
    </View>
  );
};

export default Title;
