// __tests__/landing.test.tsx
import { render, screen } from "@testing-library/react";
import Landing from "../pages/landing";

describe("Landing Page", () => {
  it("renders hero section", () => {
    render(<Landing />);
    expect(screen.getByRole("heading", { name: /the smart way/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /get started/i })).toBeInTheDocument();
  });
  it("renders features section", () => {
    render(<Landing />);
    expect(screen.getByRole("heading", { name: /features that keep you focused/i })).toBeInTheDocument();
  });
  it("renders social proof", () => {
    render(<Landing />);
    expect(screen.getByText(/trusted by students/i)).toBeInTheDocument();
  });
  it("renders testimonials", () => {
    render(<Landing />);
    expect(screen.getByRole("heading", { name: /what users are saying/i })).toBeInTheDocument();
  });
  it("renders FAQ section", () => {
    render(<Landing />);
    expect(screen.getByRole("heading", { name: /frequently asked questions/i })).toBeInTheDocument();
  });
  it("renders CTA section", () => {
    render(<Landing />);
    expect(screen.getAllByRole("button", { name: /get started/i })[0]).toBeInTheDocument();
  });
  it("renders footer", () => {
    render(<Landing />);
    expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument();
  });
});
