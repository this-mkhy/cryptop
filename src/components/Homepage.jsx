import millify from "millify";
import { Typography, Row, Col, Statistic, Alert, Button } from "antd";
import { Link } from "react-router-dom";

import { useGetCryptosQuery } from "../services/cryptoApi";
import Loader from "./Loader";

import { Cryptocurrencies, News } from "./index";

const { Title } = Typography;

const formatStat = (value) => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const number = Number(value);

  return Number.isFinite(number) ? millify(number) : "—";
};

const Homepage = () => {
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetCryptosQuery(10);

  const globalStats = data?.data?.stats;

  // Initial loading
  if (isLoading && !data) {
    return <Loader />;
  }

  // API failed or returned an unexpected response
  if (!globalStats) {
    return (
      <Alert
        type="error"
        showIcon
        message="Unable to load cryptocurrency statistics"
        description={
          error?.data?.message ||
          error?.error ||
          "The cryptocurrency API returned an unexpected response. Please try again."
        }
        action={
          <Button size="small" onClick={refetch} loading={isFetching}>
            Retry
          </Button>
        }
      />
    );
  }

  return (
    <>
      {isError && (
        <Alert
          type="warning"
          showIcon
          message="Unable to refresh cryptocurrency data"
          description="Showing previously loaded statistics."
          action={
            <Button size="small" onClick={refetch} loading={isFetching}>
              Retry
            </Button>
          }
          style={{ marginBottom: 20 }}
        />
      )}

      <Title level={2} className="heading">
        Global Crypto Stats
      </Title>

      <Row>
        <Col span={12}>
          <Statistic
            title="Total Cryptocurrencies"
            value={globalStats.total ?? "—"}
          />
        </Col>

        <Col span={12}>
          <Statistic
            title="Total Exchanges"
            value={formatStat(globalStats.totalExchanges)}
          />
        </Col>

        <Col span={12}>
          <Statistic
            title="Total Market Cap"
            value={formatStat(globalStats.totalMarketCap)}
          />
        </Col>

        <Col span={12}>
          <Statistic
            title="Total 24h Volume"
            value={formatStat(globalStats.total24hVolume)}
          />
        </Col>

        <Col span={12}>
          <Statistic
            title="Total Markets"
            value={formatStat(globalStats.totalMarkets)}
          />
        </Col>
      </Row>

      <div className="home-heading-container">
        <Title level={2} className="home-title">
          Top 10 Cryptos In The World
        </Title>

        <Title level={3} className="show-more">
          <Link to="/cryptocurrencies">Show more</Link>
        </Title>
      </div>

      <Cryptocurrencies simplified={true} />

      <div className="home-heading-container">
        <Title level={2} className="home-title">
          Top 12 Crypto News
        </Title>

        <Title level={3}>
          <Link to="/news">Show moree</Link>
        </Title>
      </div>

      <News simplified={true} />
    </>
  );
};

export default Homepage;
