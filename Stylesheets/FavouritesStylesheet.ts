import { Dimensions, StyleSheet, Platform } from "react-native";

const { width } = Dimensions.get("window");
const wp = (percentage: number) => (width * percentage) / 100;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Platform.OS === 'web' ? 10 : wp(4),
    backgroundColor: "#f8f8f8",
  },

  webScrollContainer: {
    flex: 1,
  },

  columnWrapper: {
    justifyContent: 'flex-start',
    columnGap: 10,
    rowGap: 12,
    marginRight: 30,
  },

  webSplitContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 20,
    gap: 10,
  },

  leftPane: {
  width: '100%',
  paddingHorizontal: 20,
  paddingRight: 30, 
},
  itemWrapper: {
    width:'50%'
  }
});

export default styles;
