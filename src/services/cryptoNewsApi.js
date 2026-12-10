import { createApi } from '@reduxjs/toolkit/query/react';
import { createRapidApiBaseQuery } from './rapidApi';

const baseUrl = 'https://bing-news-search1.p.rapidapi.com'
  
export const cryptoNewsApi = createApi({
    reducerPath: 'cryptoNewsApi',
    baseQuery: createRapidApiBaseQuery(baseUrl, 'bing-news-search1.p.rapidapi.com', {
      'x-bingapis-sdk': 'true',
    }),
    endpoints: (builder) => ({
      getCryptoNews: builder.query({
        query: ({newsCategory, count}) => `/news/search?q=${newsCategory}&safeSearch=Off&textFormat=Raw&freshness=Day&count=${count}`,
      }),
    }),
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;
