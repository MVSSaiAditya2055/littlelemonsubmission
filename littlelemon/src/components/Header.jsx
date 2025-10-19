import React from "react";

export default function Header() {
  return (
    <header className="header">
      <h1 aria-label="Little Lemon Restaurant">🍋 Little Lemon Restaurant</h1>
      <nav>
        <a href="#home">Home</a> | <a href="#booking">Book a Table</a>
      </nav>
    </header>
  );
}
