import { Card, CardContent, CardMedia, Fab, Typography } from "@mui/material";
import type { CharacterCardProps } from "./types";
import StarIcon from "@mui/icons-material/Star";

export const CharacterCard = ({
  name,
  portraitUrl,
  race,
  type,
  isFavorite,
  onFavoriteToggle,
}: CharacterCardProps) => {
  const favoriteButtonPosition = type === "basic" ? "right" : "left";
  return (
    <Card sx={{ position: "relative" }}>
      <CardMedia
        sx={{ height: 140 }}
        image={portraitUrl}
        title={`Portrait for ${name}`}
      />
      <Fab
        size="small"
        sx={{
          position: "absolute",
          top: 5,
          right: favoriteButtonPosition === "right" ? 5 : undefined,
        }}
        data-testid="favoriteButton"
        onClick={() => onFavoriteToggle(!isFavorite)}
      >
        <StarIcon htmlColor={!isFavorite ? "rgba(0,0,0,.2)" : "black"} />
      </Fab>
      <CardContent>
        <Typography variant="h6">{name}</Typography>
        <Typography variant="body2">{race}</Typography>
      </CardContent>
    </Card>
  );
};
