import { SPECS } from "../constants/Specifications";
import { Dimensions, StyleSheet, Platform } from "react-native";

const { width, height } = Dimensions.get("window");

const wp = (percentage: number) => (width * percentage) / 100;
const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;

const styles = StyleSheet.create({
  bodyContent: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    backgroundColor: "#f8f8f8",
    ...(Platform.OS === "web" && {
      paddingVertical: 20, 
    }),
  },

  emptyImage: {
    width: Platform.OS === "web" ? wp(22) : wp(70),
    height: Platform.OS === "web" ? wp(22) : wp(70),
    resizeMode: "contain",
    marginTop: Platform.OS === "web" ? 0 : verticalScale(-50),
  },

  bodyContainer: {
    marginTop: Platform.OS === "web" ? 8 : verticalScale(-50),
    alignItems: "center",
    maxWidth: Platform.OS === "web" ? "40%" : "90%",
    ...(Platform.OS === "web" && {
      marginBottom: 10, 
    }),
  },

  subtitle: {
    fontFamily: "Poppins_500Medium",
    fontSize: Platform.OS === "web" ? 17 : scale(18),
    textAlign: "center",
    color: SPECS.colors.blacktext,
    marginBottom: Platform.OS === "web" ? 4 : 0,
  },

  bodyText: {
    fontFamily: "Poppins_400Regular",
    fontSize: Platform.OS === "web" ? 12.5 : scale(12),
    marginTop: Platform.OS === "web" ? 4 : verticalScale(5),
    color: SPECS.colors.muted,
    textAlign: "center",
    lineHeight: Platform.OS === "web" ? 18 : undefined,
    maxWidth: Platform.OS === "web" ? "90%" : "100%",
  },

  browseBtn: {
    backgroundColor: "#ffa500",
    paddingVertical: Platform.OS === "web" ? 8 : verticalScale(12),
    paddingHorizontal: Platform.OS === "web" ? 24 : wp(10),
    marginTop: Platform.OS === "web" ? 12 : verticalScale(15),
    borderRadius: Platform.OS === "web" ? 10 : scale(18),
    alignItems: "center",
    ...(Platform.OS === "web" && {
      cursor: "pointer",
    }),
  },

  btnText: {
    color: SPECS.colors.whitetext,
    fontSize: Platform.OS === "web" ? 12.5 : scale(14),
    fontFamily: "Poppins_600SemiBold",
    textAlign: "center",
    letterSpacing: 0.3,
  },
});

export default styles;
