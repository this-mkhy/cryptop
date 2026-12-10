import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
    baseUrl: process.env.REACT_APP_BASE_URL,
    prepareHeaders: (headers) => {
        headers.set(
            'x-rapidapi-host',
            'coinranking1.p.rapidapi.com'
        );

        headers.set(
            'x-rapidapi-key',
            process.env.REACT_APP_RAPIDAPI_KEY
        );

        return headers;
    },
});

export const cryptoApi = createApi({
    reducerPath: 'cryptoApi',
    baseQuery,
    endpoints: (builder) => ({
        getCryptos: builder.query({
            query: (count) => `/coins?limit=${count}`,
        }),
        getExchanges: builder.query({
            query: () => '/exchanges',
        }),
        getCryptoDetails: builder.query({
            query: (coinId) => `/coin/${coinId}`,
        }),

        getCryptoHistory: builder.query({
            query: ({ coinId, timePeriod }) =>
                `/coin/${coinId}/history/${timePeriod}`,
        }),
    }),
});

export const {
    useGetCryptosQuery,
    useGetExchangesQuery,
    useGetCryptoDetailsQuery,
    useGetCryptoHistoryQuery,
} = cryptoApi;
