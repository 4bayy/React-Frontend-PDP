
const API_BASE_URL = import.meta.env.VITE_API_URL;

console.log("API Base URL:", API_BASE_URL);

export const api = async <T>(
  endpoint: string,
): Promise<T> => {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      headers: {
        "Content-Type": "application/json",
      }
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.message || "Something went wrong"
    );
  }

  return response.json();
};