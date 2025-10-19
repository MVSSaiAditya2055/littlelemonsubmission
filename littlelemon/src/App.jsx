import React from "react";
import BookingPage from "./components/BookingPage";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <BookingPage />
      </main>
      <Footer />
    </>
  );
}
