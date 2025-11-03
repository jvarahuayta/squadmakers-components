import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Fab,
  Typography,
} from "@mui/material";
import type { CharacterCardProps } from "./types";
import StarIcon from "@mui/icons-material/Star";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";

export const CharacterCard = (props: CharacterCardProps) => {
  const { name, portraitUrl, race, isFavorite, onFavoriteToggle } = props;
  const isHorizontalLayout =
    props.type === "gallery" && props.layout === "horizontal";
  const favoriteButtonPosition = !isHorizontalLayout ? "right" : "left";
  return (
    <Card
      data-testid="characterCardContainer"
      sx={{
        position: "relative",
        display: isHorizontalLayout ? "grid" : undefined,
        gridTemplateColumns: isHorizontalLayout ? "140px 1fr" : undefined,
      }}
    >
      <CardMedia
        sx={
          isHorizontalLayout
            ? undefined
            : { height: props.type === "gallery" ? 240 : 140 }
        }
        image={portraitUrl}
        title={`Portrait for ${name}`}
      />
      <Fab
        size="small"
        sx={{
          position: "absolute",
          top: 5,
          right: favoriteButtonPosition === "right" ? 5 : undefined,
          left: favoriteButtonPosition !== "right" ? 5 : undefined,
        }}
        data-testid="favoriteButton"
        onClick={() => onFavoriteToggle(!isFavorite)}
      >
        <StarIcon
          fontSize="small"
          htmlColor={!isFavorite ? "rgba(0,0,0,.2)" : "black"}
        />
      </Fab>
      <CardContent sx={isHorizontalLayout ? { flex: 1 } : undefined}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h6">{name}</Typography>
            <Typography variant="body2" color="textSecondary">
              {race}
            </Typography>
          </Box>
          {props.type === "gallery" && (
            <Chip
              avatar={
                props.isAlive ? (
                  <CheckCircleOutlineIcon sx={{ color: "white !important" }} />
                ) : (
                  <HighlightOffIcon sx={{ color: "white !important" }} />
                )
              }
              label={props.isAlive ? "Vivo" : "Muerto"}
              color={props.isAlive ? "success" : "error"}
            />
          )}
        </Box>
        {props.type === "gallery" && (
          <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2} mt={2}>
            <Box>
              <Typography variant="caption" color="textSecondary">
                Last known location
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {props.lastKnownLocation}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="textSecondary">
                First seen in
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {props.firstSeenIn}
              </Typography>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
