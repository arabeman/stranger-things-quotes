import axios from "axios";
const FALLBACK_API_URL = "https://strangerthings-quotes.vercel.app/api/quotes/";
const quoteApiUrl =
  import.meta.env.VITE_QUOTES_API_URL ??
  (import.meta.env.DEV ? "/api/quotes/" : FALLBACK_API_URL);

export const getQuoteAuthor = async () => {
  const result = await axios.get(quoteApiUrl);
  return result.data;
};

