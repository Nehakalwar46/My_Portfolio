import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio home content", () => {
  render(<App />);
  expect(screen.getByText(/Hi, I'm Neha Kalwar/i)).toBeInTheDocument();
});