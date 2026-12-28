import { useEffect, useState } from "react";

// Loads a list from the API. Pass null as the url while there is nothing to load.
function useFetch(url) {
  // Each result remembers its url, so an old list never shows for a new url
  const [result, setResult] = useState({ url: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Status ${response.status}`);
        setResult({ url, data: await response.json() });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Could not load the data:", error);
        setResult({ url, hasError: true });
      }
    };

    load();
    return () => controller.abort();
  }, [url, attempt]);

  const isCurrent = result.url === url;

  const retry = () => {
    setResult({ url: null });
    setAttempt(attempt + 1);
  };

  return {
    data: (isCurrent && result.data) || [],
    isLoading: Boolean(url) && !isCurrent,
    hasError: Boolean(url && isCurrent && result.hasError),
    retry,
  };
}

export default useFetch;
