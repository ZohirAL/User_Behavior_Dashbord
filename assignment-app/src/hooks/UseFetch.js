import { useState, useEffect } from "react";
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function getData() {
      try {
        setLoading(true);
        setError("");
        setData(null);
        const res = await fetch(url, {signal: controller.signal});
        if (!res.ok) {
          throw new Error(`Could not fetch data from server: ${res.status}`);
        }
        const json = await res.json();
        if(!controller.signal.aborted) setData(json);
      } catch (error) {
        if (error.name !== "AbortError") setError(error.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    getData();
    return () => controller.abort();
  }, [url]);
  return { data, loading, error };
}
