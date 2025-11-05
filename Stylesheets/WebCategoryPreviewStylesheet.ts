import { StyleSheet, Dimensions, Platform } from "react-native";
import { SPECS } from "../constants/Specifications";

const { width, height } = Dimensions.get("window");
const verticalScale = (size: number) => (height / 812) * size;



export default StyleSheet.create({
  container: {
    width: width * 0.35, 
    height: Platform.OS === "web" ? height * 0.9 : "100%",
    backgroundColor: "#fff",
    borderLeftWidth: 1,
    borderLeftColor: "#ddd",
    padding: 18,
    overflow: "hidden",
    borderRadius: 16,
    margin: "auto",
    marginTop: 20,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,

    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  previewTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    color: SPECS.colors.blacktext,
  },

  contentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 20,
    flex: 1,
  },
  textSection: {
    flex: 1,
    paddingRight: 10,
  },

  label: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12, 
    color: SPECS.colors.muted,
    marginTop: 6,
  },
  name: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    color: SPECS.colors.blacktext,
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6, 
    marginVertical: 4,
  },
  tag: {
    backgroundColor: "#f3f3f3",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3, 
  },
  tagText: {
    fontSize: 10, 
    color: SPECS.colors.blacktext,
    fontFamily: "Poppins_400Regular",
  },
  descContainer: {
    marginTop: 6,
    marginBottom: 16,
  },
  descText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: "#333",
    lineHeight: 16,
  },
  textFade: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: verticalScale(50),
  },

  imageContainer: {
    flex: 1,
    height: height * 0.45, 
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "40%",
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
    width: "80%",
  },
  iconBtn: {
    backgroundColor: "#f5f5f5",
    padding: 8, 
    borderRadius: 50,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 25,
    marginBottom:35,
    transform: [{ scale: 0.85}],
  },
  settingBtn: {
    width: 180,
    height: 40,
    backgroundColor:"#ffa821",
    color: SPECS.colors.whitetext,
    fontFamily: "Poppings_700Bold",
    fontSize: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: "bold",
    marginLeft: 30,
   flexDirection: 'row',
    
  },
  settingBtn2: {
    width: 180,
    height: 40,
    backgroundColor: "#f0f0f0",
    color: SPECS.colors.whitetext,
    fontFamily: "Poppings_700Bold",
    fontSize: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#22222288",
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: "600",
    flexDirection: 'row'
    
  },
  buttonHalf: {
    flex: 1,
    marginRight: 15,
    paddingVertical: -20
  },
});
