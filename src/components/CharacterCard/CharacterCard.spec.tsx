import { describe, expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { CharacterCard } from "./CharacterCard";

describe("<CharacterCard />", () => {
  test("should render content", async () => {
    const name = "Morty";
    const { container, getByText } = await render(
      <CharacterCard name={name} />
    );
    await expect.element(container).toBeInTheDocument();
    await expect.element(getByText(name)).toBeInTheDocument();
  });
});
