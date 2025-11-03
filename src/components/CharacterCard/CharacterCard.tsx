import { Card } from "@mui/material";
import type { CharacterCardProps } from "./types";

export const CharacterCard = ({ name }: CharacterCardProps) => {
  return <Card>{name}</Card>;
};
