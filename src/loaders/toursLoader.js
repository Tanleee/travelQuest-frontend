import dataLoader from "./dataLoader";

export default async function toursLoader() {
  return dataLoader("/api/v1/tours");
}
