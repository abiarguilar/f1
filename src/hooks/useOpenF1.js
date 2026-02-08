import { useEffect, useRef, useState } from "react";

const BASE_URL = "https://api.openf1.org/v1";

const buildUrl = (endpoint) => {
  if (!endpoint) {
    return null;
  }
  if (endpoint.startsWith("http")) {
    return endpoint;
  }
  return `${BASE_URL}/${endpoint.replace(/^\//, "")}`;
};

const useOpenF1 = (endpoint, refreshInterval = 4000) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(Boolean(endpoint));
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);
  const retryTimeoutRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    const url = buildUrl(endpoint);
    if (!url) {
      setData([]);
      setLoading(false);
      setError(null);
      return undefined;
    }

    let isActive = true;

    const fetchData = async (isPolling = false) => {
      if (!isPolling) {
        setLoading(true);
      }
      setError(null);

      if (abortRef.current) {
        abortRef.current.abort();
      }

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`OpenF1 error: ${response.status}`);
        }
        const payload = await response.json();
        if (isActive) {
          setData(payload);
          setLoading(false);
        }
      } catch (err) {
        if (!isActive || err.name === "AbortError") {
          return;
        }
        setError(err.message || "No se pudo cargar OpenF1");
        setLoading(false);
        retryTimeoutRef.current = setTimeout(() => fetchData(true), 2000);
      }
    };

    fetchData();

    if (refreshInterval) {
      intervalRef.current = setInterval(() => fetchData(true), refreshInterval);
    }

    return () => {
      isActive = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, [endpoint, refreshInterval]);

  return { data, loading, error };
};

export default useOpenF1;
