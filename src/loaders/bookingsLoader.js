// loaders/bookingsLoader.js
export default async function bookingsLoader() {
  try {
    const res = await fetch("/api/v1/bookings/my-bookings", {
      credentials: "include",
    });

    if (!res.ok) {
      if (res.status === 401) {
        // User not logged in
        return [];
      }
      throw new Error("Failed to fetch bookings");
    }

    const data = await res.json();

    // API trả về { status: 'success', tours: [...] }
    return data.tours || [];
  } catch (err) {
    console.error("Bookings loader error:", err);
    return [];
  }
}
