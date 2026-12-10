import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const createRapidApiBaseQuery = (baseUrl, host, additionalHeaders = {}) =>
  fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      headers.set('x-rapidapi-host', host);

      const apiKey = process.env.REACT_APP_RAPIDAPI_KEY;
      if (apiKey) {
        headers.set('x-rapidapi-key', apiKey);
      }

      Object.entries(additionalHeaders).forEach(([name, value]) => {
        headers.set(name, value);
      });

      return headers;
    },
  });
