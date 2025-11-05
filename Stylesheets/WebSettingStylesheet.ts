import { SPECS } from "../constants/Specifications";
import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");


const wp = (percentage: number) => (width * percentage) / 100;
const hp = (percentage: number) => (height * percentage) / 100;
const scale = (size: number) => (width / 375) * size * 0.7; 
const vScale = (size: number) => (height / 812) * size * 0.7; 

const webStyles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(5),
  },
 scroll: {
  flexGrow: 1,
  backgroundColor: '#f8f8f8',
  paddingBottom: vScale(30), 
},
  card: {
    backgroundColor: '#FFF',
    borderRadius: scale(14),
    padding: scale(14),
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: scale(5),
    elevation: 2,
    marginBottom: vScale(75), 
    marginTop: vScale(25),
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 1,
    marginRight: wp(3),
    padding: wp(5)
  },
  cardTitle: {
    fontSize: scale(12),
    fontFamily:"Poppings_700Bold",
    fontWeight: '600',
    color: '#111',
    marginBottom: vScale(17),
  },
  cardSubtitle: {
    fontSize: scale(8),
    fontFamily: "Poppins_400Regular",
    color: SPECS.colors.blacktext,
    marginBottom: vScale(20),
  },
  sectionContainer: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: scale(6),
    marginBottom: vScale(35),
    marginTop: vScale(25),
    padding: vScale(30),
    
  },
  label: {
    fontSize: scale(8),
    fontFamily: "Poppins_600SemiBold",
    fontWeight: '600',
    marginBottom: vScale(10),
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(2),
    paddingVertical: vScale(8),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: scale(6),
    marginBottom:vScale(15),
  },
  dropdownText: {
    fontSize: scale(8),
    fontFamily: "Poppins_400Regular",
    color: SPECS.colors.muted,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  smallText: {
     fontSize: scale(8),
    fontFamily: "Poppins_400Regular",
    color: SPECS.colors.muted,
    marginTop: vScale(2),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10
  },
  phoneContainer: {
    width: wp(20), 
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: wp(5)
  },
  phone: {
    width: '100%',
    aspectRatio: 9 / 16,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderRadius: scale(14),
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal:wp(10),
  },
  notch: {
    position: 'absolute',
    top: vScale(22),
    width: wp(5),
    height: vScale(10),
    borderRadius: scale(6),
    backgroundColor: '#000',
  },
  phoneContent: {
    alignItems: 'center',
  },
  statusCircle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(2),
    paddingVertical: vScale(5),
    borderRadius: scale(14),
    backgroundColor: 'rgba(88, 215, 110, 0.1)',
  },
  connectedDevice: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp(1),
    marginBottom:wp(0.5),
  },
  statusText: {
    fontSize: scale(6),
    fontFamily: "Poppins_400Regular",
    fontWeight: '600',
    color: '#0c6624ff',
    marginLeft: scale(3),
  },
  actionText: {
    marginTop: vScale(12),
     fontSize: scale(6),
    fontFamily: "Poppins_400Regular",
    color: SPECS.colors.muted,
  },
  settingBtn: {
    width: 150,
    height: 40,
    backgroundColor:"#ffa821",
    color: SPECS.colors.blacktext,
    fontFamily: "Poppings_700Bold",
    fontSize: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: "bold",
    marginLeft: 30,
    
  },
  settingBtn2: {
    width: 150,
    height: 40,
    backgroundColor: "#f0f0f0",
    color: SPECS.colors.whitetext,
    fontFamily: "Poppings_600SemiBold",
    fontSize: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#22222288",
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: "600",
  }
});

export default webStyles;
