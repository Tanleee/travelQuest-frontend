import dataLoader from "./dataLoader";

export default function tourDetailsLoader({ params }) {
  return dataLoader(`/api/v1/tours/${params.id}`);
}
