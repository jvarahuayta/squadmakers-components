import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import { CharacterCard } from "./CharacterCard";
import type { CharacterCardProps } from "./types";

const NAME = "Morty";
const RACE = "Human";
const portraitUrl = "https://rickandmortyapi.com/api/character/avatar/2.jpeg";
const onFavoriteCallback = vi.fn();

const renderComponent = (props: Partial<CharacterCardProps> = {}) =>
  render(
    <CharacterCard
      type="basic"
      name={NAME}
      isFavorite={false}
      race={RACE}
      portraitUrl={portraitUrl}
      onFavoriteToggle={onFavoriteCallback}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      {...(props as any)}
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
  test("should render content for GALLERY type", async () => {
    const firstSeenIn = "First episode";
    const lastKnownLocation = "House";
    const { container, getByText } = await renderComponent({
      type: "gallery",
      firstSeenIn,
      lastKnownLocation,
      isAlive: true,
    });
    await expect.element(container).toBeInTheDocument();
    await expect.element(getByText(NAME)).toBeInTheDocument();
    await expect.element(getByText(RACE)).toBeInTheDocument();
    await expect.element(getByText(firstSeenIn)).toBeInTheDocument();
    await expect.element(getByText(lastKnownLocation)).toBeInTheDocument();
  });
  describe("when type is GALLERY and layout is HORIZONTAL", () => {
    test("then container should have grid display", async () => {
      const { getByTestId } = await renderComponent({
        type: "gallery",
        layout: "horizontal",
      });
      await expect(
        getComputedStyle(getByTestId("characterCardContainer").element())
          .display
      ).toBe("grid");
    });
  });
});
