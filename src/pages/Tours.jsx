// Tours.jsx
import React from "react";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SearchBar";
import Footer from "../components/Footer";
import { useLoaderData } from "react-router";

function Tours() {
  const tours = useLoaderData();

  return (
    <div>
      <NavBar pageTitle="All Tours" />
      <SearchBar tours={tours} toursCount={tours.length} />
      <Footer />
    </div>
  );
}

export default Tours;
