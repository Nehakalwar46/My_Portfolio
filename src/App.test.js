import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio home content", () => {
  render(<App />);
  expect(screen.getByText(/Anurag Kumar/i)).toBeInTheDocument();
  expect(screen.getByText(/Contact is removed from the navbar/i)).toBeInTheDocument();
});
