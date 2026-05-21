import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import SalesHeader from '../../Components/Dashboard/Sales/SalesHeader.jsx';
import StatCards from '../../Components/Dashboard/Sales/StatCard.jsx';
import UpgradePromo from '../../Components/Dashboard/Sales/UpgradePromo.jsx';
import SalesOverview from '../../Components/Dashboard/Sales/SalesOverview.jsx';
import OrderStatistics from '../../Components/Dashboard/Sales/OrderStatistics.jsx';
import TopSellingCategories from '../../Components/Dashboard/Sales/TopSellingCategories.jsx';
import LatestTransactions from '../../Components/Dashboard/Sales/LatestTransactions.jsx';
import RecentActivity from '../../Components/Dashboard/Sales/RecentActivity.jsx';
import SalesStatistics from '../../Components/Dashboard/Sales/SalesStatistics.jsx';
import OverallStatistics from '../../Components/Dashboard/Sales/OverallStatistics.jsx';
import RecentOrders from '../../Components/Dashboard/Sales/RecentOrders.jsx';
import SalesByCountry from '../../Components/Dashboard/Sales/SalesByCountry.jsx';

const Sales = () => {
  return (
    <Container fluid className="bg-main dark:bg-dark-bg transition-colors duration-300 min-h-screen py-4 px-4 sm:px-6 font-poppins ">
      
      <SalesHeader />
        <Row className="gy-4 align-items-start">
          
          <Col xl={8}>
            <Row className="gy-4 align-items-start">
              
              <StatCards /> 

              <Col xxl={8} xl={12}>
                <SalesOverview />
              </Col>

              <Col xxl={4} xl={12}>
                <OrderStatistics />
              </Col>
              
            </Row>
          </Col>

          <Col xl={4}>
            <Row className="gy-4 align-items-start">
              <Col xs={12}>
                <UpgradePromo />
              </Col>
              <Col xs={12}>
                <TopSellingCategories />
              </Col>
            </Row>
          </Col>

        </Row>

        <Row className="gy-4 mt-1 align-items-start">
          <Col xxl={3} xl={6} lg={6} md={12}>
            <LatestTransactions />
          </Col>
          <Col xxl={3} xl={6} lg={6} md={12}>
            <RecentActivity />
          </Col>
          <Col xxl={3} xl={6} lg={6} md={12}>
            <SalesStatistics />
          </Col>
          <Col xxl={3} xl={6} lg={6} md={12}>
            <OverallStatistics />
          </Col>
        </Row>

        <Row className="gy-4 mt-1 align-items-start">
          <Col xl={9} lg={12}>
            <RecentOrders />
          </Col>
          
          <Col xl={3} lg={12}>
            <SalesByCountry />
          </Col>
        </Row>

    </Container>
  );
};

export default Sales;