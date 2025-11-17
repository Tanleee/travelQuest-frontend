import dataLoader from "./dataLoader";

export default function topToursLoader() {
  return dataLoader("/api/v1/tours/top-3-tours");
}
