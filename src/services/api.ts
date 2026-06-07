import axios from "axios";

const API_URL = "https://api.coinlore.net/api/tickers/";

export const getCryptos = async () => {
  const response = await axios.get(API_URL);
  return response.data.data;
};