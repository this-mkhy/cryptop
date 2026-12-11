
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const rawBaseQuery = fetchBaseQuery({
    baseUrl: 'https://cryptocurrency.cv/api/',
    timeout: 15000,
});

const getApiErrorMessage = (error) => {
    const status =
        error?.status === 'PARSING_ERROR'
            ? error.originalStatus
            : error?.status;

    if (status === 503) {
        return 'The cryptocurrency news service is temporarily unavailable. Please try again later.';
    }

    if (status === 502) {
        return 'The news server received an invalid response from its upstream service.';
    }

    if (status === 504) {
        return 'The news service took too long to respond.';
    }

    if (status === 500) {
        return 'An internal server error occurred. Please try again later.';
    }

    if (status === 429) {
        return 'Too many requests. Please wait before trying again.';
    }

    if (status === 401 || status === 403) {
        return 'Access to the news service was denied. Please check the API configuration.';
    }

    if (status === 404) {
        return 'The requested news endpoint could not be found.';
    }

    if (status === 'FETCH_ERROR') {
        return 'Unable to connect to the news service. Check your internet connection.';
    }

    if (status === 'TIMEOUT_ERROR') {
        return 'The request timed out. Please try again.';
    }

    if (status === 'PARSING_ERROR') {
        return 'The news service returned an invalid response. Please try again later.';
    }

    if (status === 'CUSTOM_ERROR') {
        return error.error || 'The news service returned an unexpected response.';
    }

    if (typeof status === 'number' && status >= 400) {
        return `The news service returned an error (${status}).`;
    }

    return 'Something went wrong while fetching cryptocurrency news.';
};

const baseQueryWithErrorHandling = async (args, api, extraOptions) => {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error) {
        return {
            error: {
                status: result.error.status,
                data: {
                    message: getApiErrorMessage(result.error),
                },
            },
        };
    }

    // Validate the response for news requests.
    if (
        api.endpoint === 'getCryptoNews' &&
        (!result.data || !Array.isArray(result.data.articles))
    ) {
        return {
            error: {
                status: 'CUSTOM_ERROR',
                data: {
                    message: 'The news service returned an unexpected data format.',
                },
            },
        };
    }

    return result;
};

export const cryptoNewsApi = createApi({
    reducerPath: 'cryptoNewsApi',
    baseQuery: baseQueryWithErrorHandling,

    endpoints: (builder) => ({
        getCryptoNews: builder.query({
            query: ({ newsCategory, count = 12 }) => {
                if (newsCategory === 'Cryptocurrency') {
                    return `news?limit=${count}`;
                }

                return `search?q=${encodeURIComponent(newsCategory)}&limit=${count}`;
            },

            transformResponse: (response) => ({
                value: response.articles.map((article) => ({
                    id: article.id || article.link,
                    name: article.title || 'Untitled article',
                    description: article.description || '',
                    url: article.link || '',
                    datePublished: article.pubDate || null,
                    provider: [
                        {
                            name: article.source || 'Unknown source',
                        },
                    ],
                    image: {
                        thumbnail: {
                            contentUrl: article.image || '',
                        },
                    },
                })),
            }),
        }),
    }),
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;
