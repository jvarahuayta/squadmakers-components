export type CharacterCardProps = {
  name: string;
  race: string;
  isFavorite: boolean;
  portraitUrl: string;
  onFavoriteToggle: (newIsFavorite: boolean) => void;
} & (
  | { type: "basic" }
  | {
      type: "gallery";
      layout: "horizontal" | "vertical";
      name: string;
      race: string;
      lastKnownLocation: string;
      firstSeenIn: string;
      isAlive: boolean;
    }
);
