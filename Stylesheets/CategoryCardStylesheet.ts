import { Dimensions, Platform, StyleSheet } from "react-native";
import { SPECS } from "../constants/Specifications";

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

const styles = StyleSheet.create({
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: SPECS.spacing.lg,
    rowGap: SPECS.spacing.lg * 1.2, 
  },

  cardWrapper: {
    ...Platform.select({
      web: {
        flexBasis: "31%", 
        maxWidth: "31%",
        borderRadius: SPECS.radius.lg,
      },
      default: {
        width: "100%",
        marginBottom: SPECS.spacing.md,
      },
    }),
  },

  cardImage: {
    width: "100%",
    aspectRatio: 1.7, 
    borderRadius: SPECS.radius.lg,
    overflow: "hidden",
    justifyContent: "flex-end",
  },

  cardImageStyle: {
    borderRadius: SPECS.radius.lg,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: SPECS.radius.lg,
  },

  cardContent: {
    paddingHorizontal: SPECS.spacing.md,
    paddingVertical: SPECS.spacing.sm + 2,
  },

  cardTitle: {
    color: SPECS.colors.whitetext,
    fontFamily: "Poppins_600SemiBold",
    fontSize: SPECS.fonts.sizes.md + 3,
    marginBottom: SPECS.spacing.xs * 0.5,
    textShadowColor: "rgba(0,0,0,0.35)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },

  cardSubtitle: {
    color: "rgba(255,255,255,0.92)",
    fontFamily: "Poppins_400Regular",
    fontSize: SPECS.fonts.sizes.sm + 1,
    marginBottom: SPECS.spacing.xs,
  },

  chip: {
    alignSelf: "flex-start",
    paddingHorizontal: SPECS.spacing.md,
    paddingVertical: SCREEN_H * 0.008,
    borderRadius: 999,
    backgroundColor: SPECS.colors.chipBg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },

  chipText: {
    color: SPECS.colors.whitetext,
    fontFamily: "Poppins_500Medium",
    fontSize: SPECS.fonts.sizes.sm + 1,
  },
});

export default styles;
