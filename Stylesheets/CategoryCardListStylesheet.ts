import { Dimensions, StyleSheet } from "react-native";
import { SPECS } from "../constants/Specifications";

const { width, height } = Dimensions.get("window");



const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: height * 0.005,
  },
  card: {
    backgroundColor: "#f8f8f8",
    borderRadius: 20,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: "hidden",
  },
  cardContentContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    gap: 12,
  },
  cardImage: {
    width: width * 0.25,
    height: width * 0.25,
    borderRadius: 12,
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: "Poppins_700Bold",
    color: "#111",
    marginBottom: -2,
  },
  cardSubtitle: {
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
    color: SPECS.colors.muted,
    marginBottom: 6,
    flexWrap: "wrap",
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: height * 0.018,
    paddingVertical: height * 0.006,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderWidth: 0.6,
    borderColor: "rgba(255,255,255,0.15)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 1.5,
    elevation: 1,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: "Poppins_500Medium",
    color: SPECS.colors.blacktext, 
  },
  webCard: {
    backgroundColor: "transparent",
    boxShadow: "none",
    borderBottomWidth: 1,
    borderBottomColor: SPECS.colors.muted + "22", 
    marginBottom: 0,
    borderRadius: 0,
  },
  webCardContentContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 14,
    paddingHorizontal: 8,
    gap: 16,
  },
  webCardImage: {
    width: width * 0.14,
    height: width * 0.10,
    borderRadius: 14,
    objectFit: "cover",
  },
  webCardContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  webCardTitle: {
    textAlign: "left",
    fontSize: 15,
    fontFamily: "Poppins_600SemiBold",
    color: "#111",
    marginBottom: 3,
  },
  webCardSubtitle: {
    textAlign: "left",
    fontSize: 12,
    color: SPECS.colors.muted,
    marginBottom: 6,
  },
  webBadge: {
    alignSelf: "flex-start",
    backgroundColor: SPECS.colors.muted + "22",
    borderRadius: 999,
    paddingHorizontal: height * 0.018,
    paddingVertical: height * 0.006,
    borderWidth: 0.8,
    borderColor: SPECS.colors.muted + "66", 
    marginTop: 4,
  },
  webBadgeText: {
    fontSize: 12,
    fontFamily: "Poppins_500Medium",
    color: SPECS.colors.blacktext, 
  },
});

export default styles;
