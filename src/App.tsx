import { Box } from "@mui/material";
import { CharacterCard } from "./components/CharacterCard";
import { useState } from "react";

export default function App() {
  const [isFavorite, setIsFavorite] = useState(false);
  return (
    <>
      <Box width={200}>
        <CharacterCard
          type="basic"
          name="Morty"
          isFavorite={isFavorite}
          race="Humano"
          portraitUrl="https://rickandmortyapi.com/api/character/avatar/2.jpeg"
          onFavoriteToggle={(newIsFavorite) => setIsFavorite(newIsFavorite)}
        />
      </Box>
      <Box width={500}>
        <CharacterCard
          type="gallery"
          layout="horizontal"
          name="Morty"
          isFavorite={isFavorite}
          race="Humano"
          portraitUrl="https://rickandmortyapi.com/api/character/avatar/2.jpeg"
          onFavoriteToggle={(newIsFavorite) => setIsFavorite(newIsFavorite)}
          firstSeenIn="Never Ricking Morty"
          isAlive={false}
          lastKnownLocation="Story train"
        />
      </Box>
      <Box width={350}>
        <CharacterCard
          type="gallery"
          layout="vertical"
          name="Morty"
          isFavorite={isFavorite}
          race="Humano"
          portraitUrl="https://rickandmortyapi.com/api/character/avatar/2.jpeg"
          onFavoriteToggle={(newIsFavorite) => setIsFavorite(newIsFavorite)}
          firstSeenIn="Never Ricking Morty"
          isAlive={false}
          lastKnownLocation="Story train"
        />
      </Box>
    </>
  );
}
