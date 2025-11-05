import { Dimensions, Platform, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

const scaleW = (size: number) => (width / 375) * size;
const scaleH = (size: number) => (height / 812) * size;

const styles = StyleSheet.create({
  card: {
    width: '47%',
    aspectRatio: 0.7,
    borderRadius: scaleW(18),
    overflow: 'hidden',
    marginBottom: scaleH(15),

    ...Platform.select({
      web: {
        width: '15.3%',             
        marginBottom: 14,
        marginHorizontal: '0.5%',
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'all 0.25s ease-in-out',
      },
    }),
  },

  splitCard: {
    ...Platform.select({
      web: {
        width: '31%', 
      },
    }),
  },

  image: {
    width: '100%',
    height: '100%',
    borderRadius: scaleW(18),
    ...Platform.select({
      web: {
        borderRadius: 16,
      },
    }),
  },

  overlay: {
    position: 'absolute',
    bottom: scaleH(10),
    left: scaleW(8),
    right: scaleW(8),
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    gap: scaleH(3),
    ...Platform.select({
      web: {
        bottom: 12,
        left: 10,
        right: 10,
        gap: 3,
      },
    }),
  },

  likedIconPosioning: {
    position: 'absolute',
    top: scaleH(10),
    right: scaleW(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Platform.select({
      web: {
        top: 10,
        right: 10,
      },
    }),
  },

  title: {
    color: '#fff',
    fontSize: scaleW(13),
    fontFamily: 'Poppins_600SemiBold',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    ...Platform.select({
      web: {
        fontSize: 12,
      },
    }),
  },

  subtitle: {
    fontSize: scaleW(11),
    fontFamily: 'Poppins_400Regular',
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.4)',
    paddingHorizontal: scaleW(6),
    paddingVertical: scaleH(2),
    borderRadius: scaleW(12),
    overflow: 'hidden',
    ...Platform.select({
      web: {
        fontSize: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
      },
    }),
  },

  heartContainerActive: {
    backgroundColor: '#fff',
    borderRadius: scaleW(30),
    padding: scaleW(5),
    alignItems: 'center',
    justifyContent: 'center',
  },

  heartContainerInactive: {
    borderRadius: scaleW(30),
    padding: scaleW(5),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
});

export default styles;
