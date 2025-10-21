// src/hooks/useFetch.js
import { useState, useEffect, useRef, useCallback } from "react";

export default function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);
  const [reloadIndex, setReloadIndex] = useState(0);

  // call to refetch
  const refetch = useCallback(() => setReloadIndex(i => i + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;
    const signal = controller.signal;

    let canceled = false;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const res = await fetch(url, { signal, ...options });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!canceled) setData(json);
      } catch (err) {
        if (err.name === "AbortError") return;
        if (!canceled) setError(err.message || "Fetch error");
      } finally {
        if (!canceled) setLoading(false);
      }
    })();

    return () => {
      canceled = true;
      controller.abort();
    };
    // NOTE: stringify options to detect shallow changes. Avoid functions in options.
  }, [url, reloadIndex, JSON.stringify(options)]);

  return { data, loading, error, refetch };
}
