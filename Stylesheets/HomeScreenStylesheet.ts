import { SPECS } from "../constants/Specifications";
import { Dimensions, Platform, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");


const wp = (percentage: number): number => (width * percentage) / 100;
const hp = (percentage: number): number => (height * percentage) / 100;


const styles = StyleSheet.create({
    root: {
    flex: 1,
    minHeight: Platform.OS === 'web' ? ('80vh' as unknown as number) : undefined,
    backgroundColor: "#f8f8f8"
  },
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(3),
    flexGrow: 1,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  
  sectionHeader: {
    marginTop: hp(3),
    marginBottom: hp(1),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: SPECS.colors.blacktext,
  },
  seeAll: {
    fontFamily: "Poppins_400Regular",
    color: SPECS.colors.muted,
    fontSize: SPECS.fonts.sizes.sm + 1,
  },
  list: {
    marginTop: hp(0.8),
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center'
  },
  webList: {
    flexDirection: "row", 
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20, 
    maxWidth: 1100,
    alignSelf: "center",
  },
});

export default styles;
