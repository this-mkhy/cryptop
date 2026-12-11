
import React, { useState } from 'react';
import {
    Select,
    Typography,
    Row,
    Col,
    Avatar,
    Card,
    Alert,
    Button,
    Empty,
} from 'antd';
import moment from 'moment';

import { useGetCryptosQuery } from '../services/cryptoApi';
import { useGetCryptoNewsQuery } from '../services/cryptoNewsApi';
import Loader from './Loader';

const { Text, Title } = Typography;
const { Option } = Select;

const News = ({ simplified }) => {
    const [newsCategory, setNewsCategory] = useState('Cryptocurrency');

    const {
        data: cryptoNews,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useGetCryptoNewsQuery({
        newsCategory,
        count: simplified ? 12 : 24,
    });

    const { data } = useGetCryptosQuery(100);

    const newsItems = cryptoNews?.value || [];

    const handleRetry = () => {
        refetch();
    };

    const getNewsDescription = (description) => {
        if (!description) {
            return 'No description available.';
        }

        return description.length > 100
            ? `${description.substring(0, 100)}...`
            : description;
    };

    const getProviderName = (news) => {
        return news.provider?.[0]?.name || 'Unknown source';
    };

    // Initial loading state
    if (isLoading && !cryptoNews) {
        return <Loader />;
    }

    // Error state without previously loaded data
    if (isError && newsItems.length === 0) {
        return (
            <Alert
                type="error"
                showIcon
                message="Unable to load cryptocurrency news"
                description={
                    error?.data?.message ||
                    'Something went wrong while fetching news.'
                }
                action={
                    <Button
                        size="small"
                        onClick={handleRetry}
                        loading={isFetching}
                    >
                        Retry
                    </Button>
                }
            />
        );
    }

    return (
        <Row gutter={[24, 24]}>
            {!simplified && (
                <Col span={24}>
                    <Title level={2} className="home-title">
                        Top 24 Crypto News
                    </Title>

                    <Select
                        showSearch
                        className="select-news"
                        placeholder="Select a Crypto"
                        optionFilterProp="children"
                        value={newsCategory}
                        onChange={setNewsCategory}
                        filterOption={(input, option) =>
                            String(option.children)
                                .toLowerCase()
                                .includes(input.toLowerCase())
                        }
                    >
                        <Option value="Cryptocurrency">
                            Cryptocurrency
                        </Option>

                        {data?.data?.coins?.map((currency) => (
                            <Option
                                key={currency.uuid}
                                value={currency.name}
                            >
                                {currency.name}
                            </Option>
                        ))}
                    </Select>
                </Col>
            )}

            {/* Background refresh error */}
            {isError && newsItems.length > 0 && (
                <Col span={24}>
                    <Alert
                        type="warning"
                        showIcon
                        message="Unable to refresh news"
                        description={
                            error?.data?.message ||
                            'Showing previously loaded news.'
                        }
                        action={
                            <Button
                                size="small"
                                onClick={handleRetry}
                                loading={isFetching}
                            >
                                Retry
                            </Button>
                        }
                    />
                </Col>
            )}

            {/* Background loading indicator */}
            {isFetching && newsItems.length > 0 && (
                <Col span={24}>
                    <Text type="secondary">
                        Refreshing news...
                    </Text>
                </Col>
            )}

            {/* Empty state */}
            {!isFetching && newsItems.length === 0 && (
                <Col span={24}>
                    <Empty description="No news found for this topic." />
                </Col>
            )}

            {/* News cards */}
            {newsItems.map((news, index) => {
                const providerName = getProviderName(news);
                const imageUrl = news.image?.thumbnail?.contentUrl;
                const publishedDate = news.datePublished;

                return (
                    <Col
                        xs={24}
                        sm={12}
                        lg={8}
                        key={news.id || index}
                    >
                        <Card hoverable className="news-card">
                            <a
                                href={news.url || undefined}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(event) => {
                                    if (!news.url) {
                                        event.preventDefault();
                                    }
                                }}
                            >
                                <div className="news-image-container">
                                    <Title
                                        className="news-title"
                                        level={4}
                                    >
                                        {news.name || 'Untitled article'}
                                    </Title>

                                    {imageUrl && (
                                        <img
                                            src={imageUrl}
                                            alt={news.name || 'News image'}
                                            onError={(event) => {
                                                event.currentTarget.style.display =
                                                    'none';
                                            }}
                                        />
                                    )}
                                </div>

                                <p>
                                    {getNewsDescription(news.description)}
                                </p>

                                <div className="provider-container">
                                    <div>
                                        <Avatar>
                                            {providerName.charAt(0).toUpperCase()}
                                        </Avatar>

                                        <Text className="provider-name">
                                            {providerName}
                                        </Text>
                                    </div>

                                    <Text>
                                        {publishedDate &&
                                        moment(publishedDate).isValid()
                                            ? moment(publishedDate).fromNow()
                                            : ''}
                                    </Text>
                                </div>
                            </a>
                        </Card>
                    </Col>
                );
            })}
        </Row>
    );
};

export default News;
