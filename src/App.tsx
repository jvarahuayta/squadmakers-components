import { Box } from "@mui/material";
import { CharacterCard } from "./components/CharacterCard";

export default function App() {
  return (
    <Box width={200}>
      <CharacterCard
        type="basic"
        name="Morty"
        isFavorite={false}
        race="Humano"
        portraitUrl="https://rickandmortyapi.com/api/character/avatar/2.jpeg"
        onFavoriteToggle={() => null}
      />
    </Box>
  );
}
