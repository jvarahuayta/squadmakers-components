export type CharacterCardProps = {
  name: string;
  race: string;
  isFavorite: boolean;
  imageUrl: string;
} & (
  | { type: "basic" }
  | {
      type: "gallery";
      name: string;
      race: string;
      lastKnownLocation: string;
      firstSeenIn: string;
      isAlive: boolean;
    }
);
