import { Box } from "@mui/material";

// default colors for the product tile
const COLOR_MAP = {
  red: "#E3667F", pink: "#F6B4C3", white: "#F7EFEA", purple: "#B79AD3", yellow: "#F4D878",
  orange: "#F5B27A", blue: "#9DBDE3", green: "#A9CBA9", peach: "#F8C9B0", cream: "#F5E9D5", lavender: "#C9B8E6",
};
const EMOJI = { bouquets: "🌹", wedding: "💐", gifts: "🎁", custom: "🌸" };

export const colorOf = (name) => COLOR_MAP[String(name).toLowerCase()] || "#EBD7DD";

export default function ProductImage({ product, height = 200, sx = {} }) {
  const photo = product?.images?.[0];
  if (photo) {
    return (
      <Box component="img" src={photo} alt={product.name} loading="lazy"
        sx={{ width: "100%", height, objectFit: "cover", display: "block", ...sx }} />
    );
  }
  const [c1 = "#EBD7DD", c2 = c1] = (product?.colors || []).map(colorOf);
  const slug = product?.categoryId?.slug;
  return (
    <Box
      role="img"
      aria-label={product?.name}
      sx={{
        height, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: height / 3.2, background: `linear-gradient(135deg, ${c1}, ${c2})`, ...sx,
      }}
    >
      {EMOJI[slug] || "🌸"}
    </Box>
  );
}
