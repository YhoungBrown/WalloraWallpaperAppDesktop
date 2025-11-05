import { Dimensions, Platform, StyleSheet } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { SPECS } from '../constants/Specifications';

const { width, height } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;
const wp = (percentage: number) => (width * percentage) / 100;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },

 contentContainer: {
  flex: 1,
  paddingHorizontal: scale(16),
  backgroundColor: "#f8f8f8",
},
headerContainer: {
  backgroundColor: "#f8f8f8",
  paddingHorizontal: wp(4),
  paddingVertical: verticalScale(20),
  ...(Platform.OS === 'web' && {
    paddingHorizontal: '4%',
    paddingVertical: 14,
  }),
},


  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SPECS.colors.bg,
    paddingHorizontal: wp(4),
    paddingVertical: verticalScale(14),
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoMark: {
    width: wp(9),
    height: wp(9),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
  logoText: {
    fontSize: RFValue(30, 680),
    fontWeight: '700',
    textAlign: 'center',
  },
  appName: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: SPECS.fonts.sizes.sm + 2,
    color: SPECS.colors.blacktext,
  },

 backarrowSection: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: scale(3),
  marginTop: verticalScale(6),
  marginBottom:  verticalScale(2),
  ...(Platform.OS === 'web' && {
    marginTop: 8,
    marginBottom: 20,
    gap: 4,
  }),
},

  backText: {
    fontSize: scale(11),
    fontFamily: 'Poppins_400Regular',
    color: SPECS.colors.muted,
    ...(Platform.OS === 'web' && {
      fontSize: 12,
    }),
},
  header: {
    marginBottom: verticalScale(10),
    marginTop: verticalScale(20),
  },
 heading: {
  fontSize: Platform.OS === 'web' ? 28 : scale(22),
  fontFamily: 'Poppins_500Medium',
  color: '#111',
  marginTop: Platform.OS === 'web' ? 10 : verticalScale(22),
  marginBottom: Platform.OS === 'web' ? 8 : verticalScale(10),
  textAlign: 'left',
  },

  webScrollContainer: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  webSplitContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: '2%',
    gap: 28,
  },
  leftPane: {
    width: '50%',
    paddingHorizontal: '2%',
  },
  rightPane: {
    width: '50%',
    paddingLeft: '2%',
  },
  backarrowSectionWeb: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 18,
    marginBottom: 10,
  },
  backTextWeb: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: SPECS.colors.muted,
  },
  headingWeb: {
    fontSize: 22,
    fontFamily: 'Poppins_500Medium',
    color: '#111',
    marginBottom: 16,
    marginTop: 4,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  emptyPreview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontFamily: 'Poppins_400Regular',
    fontSize: scale(14),
    color: SPECS.colors.muted,
  },
});

export default styles;
