import { describe, expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { CharacterCard } from "./CharacterCard";

const NAME = "Morty";
const IMAGE_URL = "https://rickandmortyapi.com/api/character/avatar/2.jpeg";

const renderComponent = () =>
  render(
    <CharacterCard
      type="basic"
      name={NAME}
      isFavorite={false}
      race="Human"
      imageUrl={IMAGE_URL}
    />
  );

describe("<CharacterCard />", () => {
  test("should render content", async () => {
    const { container, getByText } = await renderComponent();
    await expect.element(container).toBeInTheDocument();
    await expect.element(getByText(NAME)).toBeInTheDocument();
  });
});
