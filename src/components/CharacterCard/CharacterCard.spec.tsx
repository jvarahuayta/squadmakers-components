import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { CharacterCard } from "./CharacterCard";

const NAME = "Morty";
const RACE = "Human";
const portraitUrl = "https://rickandmortyapi.com/api/character/avatar/2.jpeg";
const onFavoriteCallback = vi.fn();

const renderComponent = () =>
  render(
    <CharacterCard
      type="basic"
      name={NAME}
      isFavorite={false}
      race={RACE}
      portraitUrl={portraitUrl}
      onFavoriteToggle={onFavoriteCallback}
    />
  );

describe("<CharacterCard />", () => {
  test("should render content for BASIC type", async () => {
    const { container, getByText } = await renderComponent();
    await expect.element(container).toBeInTheDocument();
    await expect.element(getByText(NAME)).toBeInTheDocument();
    await expect.element(getByText(RACE)).toBeInTheDocument();
  });
  test("should call onFavoriteToggle on favorite click", async () => {
    const { getByTestId } = await renderComponent();
    await getByTestId("favoriteButton").click();
    await expect(onFavoriteCallback).toHaveBeenCalled();
  });
});
