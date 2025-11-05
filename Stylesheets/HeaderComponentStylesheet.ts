import { SPECS } from "@/constants/Specifications";
import { Dimensions, StyleSheet, Platform } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";

const { width, height } = Dimensions.get("window");

const wp = (percentage: number): number => (width * percentage) / 100;
const hp = (percentage: number): number => (height * percentage) / 100;

const isWeb = Platform.OS === "web";

export const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: SPECS.colors.bg,
    paddingHorizontal: wp(4),
    paddingVertical: isWeb ? hp(0.8) : hp(0.2),
    elevation: 3,
    borderBottomWidth: Platform.OS === 'web' ? 1.2 : 1,
    borderBottomColor: "#00000010",
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoMark: {
    width: 58,
    height: 58,
    justifyContent: "center",
    alignItems: "center",
    marginRight: wp(0.2), 
    marginBottom: 0,
  },

  logoText: {
    fontSize: RFValue(30, 680),
    fontWeight: "700",
    fontFamily: "Poppins_600SemiBold",
    textAlign: "center",
    backgroundColor: "transparent",
  },

  appName: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: SPECS.fonts.sizes.sm + 2,
    color: SPECS.colors.blacktext,
    marginLeft: wp(0), 
  },

  menuIcon: {
    padding: wp(0.3),
  },

  webMenuRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: wp(0.5), 
  },

  webMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp(0.3),
    paddingHorizontal: wp(1.2),
    borderRadius: SPECS.radius.md,
  },

  webMenuText: {
    fontFamily: "Poppins_500Medium",
    fontSize: SPECS.fonts.sizes.sm + 1,
    marginLeft: wp(0.5),
  },

  activeMenuItem: {
    backgroundColor: "rgba(59, 59, 59, 0.07)", 
    padding: 50,
     paddingVertical: hp(1.5), 
  borderRadius: SPECS.radius.md + 2, 
  },

  inactiveText: {
    color: SPECS.colors.muted,
  },

  activeText: {
    color: SPECS.colors.blacktext,
    fontWeight: "600", 
  },

  inactiveIcon: {
    color: SPECS.colors.muted,
  },

  activeIcon: {
    color: SPECS.colors.blacktext,
  },
});

export default styles;
