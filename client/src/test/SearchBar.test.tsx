import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../components/SearchBar";

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

describe("<SearchBar />", () => {
  it("calls onChangeDebounced after debounce delay", async () => {
    const onChangeDebounced = vi.fn();
    const user = userEvent.setup();

    render(<SearchBar value="" onChangeDebounced={onChangeDebounced} />);

    const input = screen.getByLabelText(/search movies/i);

    await user.type(input, "matrix");
    expect(onChangeDebounced).not.toHaveBeenCalled();

    await sleep(350);

    expect(onChangeDebounced).toHaveBeenCalledTimes(1);
    expect(onChangeDebounced).toHaveBeenCalledWith("matrix");
  });
});
