import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

export const wp = (percentage: number): number => (width * percentage) / 100;
export const hp = (percentage: number): number => (height * percentage) / 100;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: Platform.OS === 'web' ? height : undefined, 
  },

  bodyContent: {
    paddingHorizontal: wp(4),
  },

  ViewType: {
    marginTop: hp(-1),
    marginBottom: Platform.OS === 'web' ? hp(4) : hp(2),
    flexDirection: 'row',
    alignItems: 'center',
  },

  ViewTypeArrangement: {
    flexDirection: 'row',
    gap: wp(2),
    marginLeft: 'auto',
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  scrollContainer: {
    flexGrow: 1,
    paddingBottom: hp(8),
  },

  webScrollContainer: {
    minHeight: height,
    paddingBottom: 40,
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: Platform.OS === 'web' ? 'flex-start' : 'space-between',

    ...(Platform.OS === 'web'
      ? {
          columnGap: 14, 
          rowGap: 14, 
          marginHorizontal: '0.8%',
        }
      : {
          rowGap: 2,
        }),
  },

  listContainer: {
    flexDirection: 'column',
  },

  webGrid: {
    marginHorizontal: '1%',
  },
});

export default styles;
