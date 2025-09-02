import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAnalytics } from '../../contexts/AnalyticsContext';

const DashboardContainer = styled(motion.div)`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 2rem;
  margin-top: 2rem;
  backdrop-filter: blur(10px);
`;

const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
`;

const DashboardTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
  margin: 0;
`;

const TimeFilter = styled.div`
  display: flex;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 25px;
  padding: 0.25rem;
`;

const FilterButton = styled.button`
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  border: none;
  color: ${props => props.active ? '#fff' : 'rgba(255, 255, 255, 0.6)'};
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
`;

const MetricCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: ${props => props.color || 'linear-gradient(90deg, #667eea, #764ba2)'};
  }
`;

const MetricValue = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const MetricLabel = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const MetricChange = styled.div`
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  font-weight: 500;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
  margin-top: 0.25rem;
`;

const ChartContainer = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const ChartTitle = styled.h4`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 1rem;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const LoadingState = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: rgba(255, 255, 255, 0.5);
  font-family: 'Inter', sans-serif;
`;

const AnalyticsDashboard = ({ projectId }) => {
  const { getProjectMetrics, isInitialized } = useAnalytics();
  const [timeFilter, setTimeFilter] = useState('7d');
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    if (isInitialized && projectId) {
      const projectMetrics = getProjectMetrics(projectId);
      setMetrics(projectMetrics);
    }
  }, [isInitialized, projectId, getProjectMetrics]);

  // Generate sample chart data (in real app, this would come from your analytics service)
  const generateChartData = () => {
    const days = timeFilter === '7d' ? 7 : timeFilter === '30d' ? 30 : 90;
    const data = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        views: Math.floor(Math.random() * 50) + 10,
        clicks: Math.floor(Math.random() * 20) + 5,
        time: Math.floor(Math.random() * 300) + 60
      });
    }
    
    return data;
  };

  const chartData = generateChartData();
  
  const engagementData = [
    { name: 'Direct Views', value: 45, color: '#667eea' },
    { name: 'Social Media', value: 30, color: '#764ba2' },
    { name: 'Search', value: 15, color: '#10b981' },
    { name: 'Referral', value: 10, color: '#f59e0b' }
  ];

  if (!isInitialized) {
    return (
      <DashboardContainer>
        <LoadingState>Loading analytics...</LoadingState>
      </DashboardContainer>
    );
  }

  if (!metrics) {
    return (
      <DashboardContainer>
        <LoadingState>No analytics data available</LoadingState>
      </DashboardContainer>
    );
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <DashboardContainer
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <DashboardHeader>
        <DashboardTitle>Project Analytics</DashboardTitle>
        <TimeFilter>
          {['7d', '30d', '90d'].map((period) => (
            <FilterButton
              key={period}
              active={timeFilter === period}
              onClick={() => setTimeFilter(period)}
            >
              {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : '90 Days'}
            </FilterButton>
          ))}
        </TimeFilter>
      </DashboardHeader>

      <MetricsGrid>
        <MetricCard
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          color="linear-gradient(90deg, #667eea, #764ba2)"
        >
          <MetricValue>{metrics.totalViews || 0}</MetricValue>
          <MetricLabel>Total Views</MetricLabel>
          <MetricChange positive>+12% vs last period</MetricChange>
        </MetricCard>

        <MetricCard
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          color="linear-gradient(90deg, #10b981, #059669)"
        >
          <MetricValue>{metrics.totalClicks || 0}</MetricValue>
          <MetricLabel>Total Clicks</MetricLabel>
          <MetricChange positive>+8% vs last period</MetricChange>
        </MetricCard>

        <MetricCard
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          color="linear-gradient(90deg, #f59e0b, #d97706)"
        >
          <MetricValue>{Math.round(metrics.averageTimeSpent / 1000) || 0}s</MetricValue>
          <MetricLabel>Avg. Time Spent</MetricLabel>
          <MetricChange positive>+15% vs last period</MetricChange>
        </MetricCard>

        <MetricCard
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          color="linear-gradient(90deg, #ec4899, #be185d)"
        >
          <MetricValue>{metrics.conversionRate?.toFixed(1) || 0}%</MetricValue>
          <MetricLabel>Conversion Rate</MetricLabel>
          <MetricChange positive>+5% vs last period</MetricChange>
        </MetricCard>
      </MetricsGrid>

      <ChartsGrid>
        <ChartContainer>
          <ChartTitle>Views & Engagement Over Time</ChartTitle>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              />
              <YAxis hide />
              <Area
                type="monotone"
                dataKey="views"
                stroke="#667eea"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#viewsGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer>
          <ChartTitle>Traffic Sources</ChartTitle>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={engagementData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {engagementData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </ChartsGrid>
    </DashboardContainer>
  );
};

export default AnalyticsDashboard;
