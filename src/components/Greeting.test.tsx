import React from "react";
import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

test("renders greeting with name", () => {
  render(<Greeting name="Manu" />);
  const element = screen.getByText(/Hello, Manu!/i);
  expect(element).toBeInTheDocument();
});
