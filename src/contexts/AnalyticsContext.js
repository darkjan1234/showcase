import React, { createContext, useContext, useEffect, useState } from 'react';
import ReactGA from 'react-ga4';
import mixpanel from 'mixpanel-browser';

const AnalyticsContext = createContext();

// Analytics configuration
const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID || 'GA_MEASUREMENT_ID';
const MIXPANEL_TOKEN = process.env.REACT_APP_MIXPANEL_TOKEN || 'MIXPANEL_TOKEN';

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
};

export const AnalyticsProvider = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [projectMetrics, setProjectMetrics] = useState({});

  useEffect(() => {
    // Initialize Google Analytics 4
    if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'GA_MEASUREMENT_ID') {
      try {
        ReactGA.initialize(GA_MEASUREMENT_ID);
      } catch (error) {
        console.warn('Failed to initialize Google Analytics:', error);
      }
    }

    // Initialize Mixpanel
    if (MIXPANEL_TOKEN && MIXPANEL_TOKEN !== 'MIXPANEL_TOKEN') {
      try {
        mixpanel.init(MIXPANEL_TOKEN, {
          debug: process.env.NODE_ENV === 'development',
          track_pageview: false, // We'll handle this manually
          persistence: 'localStorage',
          disable_all_events: false,
          disable_persistence: false
        });
      } catch (error) {
        console.warn('Failed to initialize Mixpanel:', error);
      }
    }

    // Set initialized to true regardless of analytics setup for development
    setIsInitialized(true);
  }, []);

  // Track page views
  const trackPageView = (page) => {
    if (!isInitialized) return;

    // Google Analytics tracking
    try {
      if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'GA_MEASUREMENT_ID') {
        ReactGA.send({ hitType: 'pageview', page });
      }
    } catch (error) {
      console.warn('GA tracking failed:', error);
    }

    // Mixpanel tracking
    try {
      if (MIXPANEL_TOKEN && MIXPANEL_TOKEN !== 'MIXPANEL_TOKEN' && mixpanel.track) {
        mixpanel.track('Page View', { page });
      }
    } catch (error) {
      console.warn('Mixpanel tracking failed:', error);
    }
  };

  // Track project interactions
  const trackProjectInteraction = (projectId, action, metadata = {}) => {
    if (!isInitialized) return;

    const eventData = {
      project_id: projectId,
      action,
      timestamp: Date.now(),
      ...metadata
    };

    // Google Analytics event
    try {
      if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'GA_MEASUREMENT_ID') {
        ReactGA.event({
          category: 'Project',
          action,
          label: projectId,
          value: metadata.value || 1
        });
      }
    } catch (error) {
      console.warn('GA event tracking failed:', error);
    }

    // Mixpanel event
    try {
      if (MIXPANEL_TOKEN && MIXPANEL_TOKEN !== 'MIXPANEL_TOKEN' && mixpanel.track) {
        mixpanel.track('Project Interaction', eventData);
      }
    } catch (error) {
      console.warn('Mixpanel event tracking failed:', error);
    }

    // Update local metrics
    setProjectMetrics(prev => ({
      ...prev,
      [projectId]: {
        ...prev[projectId],
        totalViews: (prev[projectId]?.totalViews || 0) + (action === 'view' ? 1 : 0),
        totalClicks: (prev[projectId]?.totalClicks || 0) + (action === 'click' ? 1 : 0),
        lastInteraction: Date.now()
      }
    }));
  };

  // Track time spent on project
  const trackTimeSpent = (projectId, timeSpent) => {
    if (!isInitialized) return;

    // Google Analytics event
    try {
      if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'GA_MEASUREMENT_ID') {
        ReactGA.event({
          category: 'Engagement',
          action: 'Time Spent',
          label: projectId,
          value: Math.round(timeSpent / 1000) // Convert to seconds
        });
      }
    } catch (error) {
      console.warn('GA time tracking failed:', error);
    }

    // Mixpanel event
    try {
      if (MIXPANEL_TOKEN && MIXPANEL_TOKEN !== 'MIXPANEL_TOKEN' && mixpanel.track) {
        mixpanel.track('Time Spent', {
          project_id: projectId,
          time_spent: timeSpent,
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.warn('Mixpanel time tracking failed:', error);
    }

    // Update average time
    setProjectMetrics(prev => ({
      ...prev,
      [projectId]: {
        ...prev[projectId],
        totalTimeSpent: (prev[projectId]?.totalTimeSpent || 0) + timeSpent,
        sessionCount: (prev[projectId]?.sessionCount || 0) + 1,
        averageTimeSpent: ((prev[projectId]?.totalTimeSpent || 0) + timeSpent) /
                         ((prev[projectId]?.sessionCount || 0) + 1)
      }
    }));
  };

  // Track conversion events
  const trackConversion = (projectId, conversionType, value = 1) => {
    if (!isInitialized) return;

    // Google Analytics event
    try {
      if (GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'GA_MEASUREMENT_ID') {
        ReactGA.event({
          category: 'Conversion',
          action: conversionType,
          label: projectId,
          value
        });
      }
    } catch (error) {
      console.warn('GA conversion tracking failed:', error);
    }

    // Mixpanel event
    try {
      if (MIXPANEL_TOKEN && MIXPANEL_TOKEN !== 'MIXPANEL_TOKEN' && mixpanel.track) {
        mixpanel.track('Conversion', {
          project_id: projectId,
          conversion_type: conversionType,
          value,
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.warn('Mixpanel conversion tracking failed:', error);
    }

    setProjectMetrics(prev => ({
      ...prev,
      [projectId]: {
        ...prev[projectId],
        conversions: (prev[projectId]?.conversions || 0) + 1,
        conversionRate: ((prev[projectId]?.conversions || 0) + 1) /
                       (prev[projectId]?.totalViews || 1) * 100
      }
    }));
  };

  // Get project metrics
  const getProjectMetrics = (projectId) => {
    return projectMetrics[projectId] || {
      totalViews: 0,
      totalClicks: 0,
      averageTimeSpent: 0,
      conversions: 0,
      conversionRate: 0,
      lastInteraction: null
    };
  };

  // Get all metrics
  const getAllMetrics = () => {
    return projectMetrics;
  };

  const value = {
    isInitialized,
    trackPageView,
    trackProjectInteraction,
    trackTimeSpent,
    trackConversion,
    getProjectMetrics,
    getAllMetrics,
    projectMetrics
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};
