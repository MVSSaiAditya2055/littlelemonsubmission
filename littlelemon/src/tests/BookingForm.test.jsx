import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "../components/BookingForm";
import "@testing-library/jest-dom";

test("renders booking form correctly", () => {
  render(<BookingForm />);
  expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
});

test("shows error if form is submitted empty", () => {
  render(<BookingForm />);
  const button = screen.getByText(/Book Now/i);
  fireEvent.click(button);
  expect(screen.getByText(/Please fill in all required fields/i)).toBeInTheDocument();
});
