# Portfolio - Active Theory Inspired

An immersive, React-based portfolio website inspired by Active Theory's presentation style, featuring advanced animations, full-screen project showcases, and integrated analytics dashboard.

## ✨ Features

### 🎨 **Active Theory Inspired Design**
- **Immersive Full-Screen Sections**: Each project gets a dedicated full-screen showcase
- **Dynamic Project Modals**: Smooth transitions with detailed project information
- **Modern Dark Theme**: Sophisticated black background with subtle gradients
- **Advanced Animations**: GSAP and Framer Motion powered interactions
- **Custom Cursor**: Interactive cursor that responds to hover states

### 📊 **Analytics & Dashboard**
- **Real-time Project Tracking**: Track views, clicks, and engagement per project
- **Interactive Dashboard**: Beautiful charts showing project performance
- **Multiple Analytics Providers**: Support for Google Analytics 4 and Mixpanel
- **Time-based Metrics**: Track time spent on each project
- **Conversion Tracking**: Monitor project-specific conversion rates

### 🚀 **Technical Excellence**
- **React 18**: Latest React features with hooks and context
- **Styled Components**: CSS-in-JS for component-based styling
- **Framer Motion**: Smooth animations and page transitions
- **GSAP**: Advanced timeline animations
- **Three.js Integration**: 3D elements and particle systems
- **Responsive Design**: Seamless experience across all devices

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Quick Start

1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_GA_MEASUREMENT_ID=your_google_analytics_id
   REACT_APP_MIXPANEL_TOKEN=your_mixpanel_token
   ```

3. **Start development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/
│   ├── AnalyticsDashboard/     # Project analytics dashboard
│   ├── Cursor/                 # Custom cursor component
│   ├── FilterBar/              # Project category filters
│   ├── Hero/                   # Landing hero section
│   ├── LoadingScreen/          # Initial loading animation
│   ├── Navigation/             # Main navigation
│   ├── ProjectCard/            # Individual project cards
│   ├── ProjectGrid/            # Projects grid layout
│   └── ProjectModal/           # Full-screen project modal
├── contexts/
│   ├── AnalyticsContext.js     # Analytics state management
│   └── ProjectContext.js       # Project data management
├── styles/
│   └── global.css              # Global styles and utilities
├── App.js                      # Main app component
└── index.js                    # App entry point
```

## 🎯 Analytics Setup

### Google Analytics 4

1. **Create GA4 Property**
   - Go to [Google Analytics](https://analytics.google.com)
   - Create a new GA4 property
   - Copy your Measurement ID

2. **Add to Environment**
   ```env
   REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

### Mixpanel Setup

1. **Create Mixpanel Project**
   - Go to [Mixpanel](https://mixpanel.com)
   - Create a new project
   - Copy your Project Token

2. **Add to Environment**
   ```env
   REACT_APP_MIXPANEL_TOKEN=your_token_here
   ```

## 📊 Dashboard Features

### Metrics Tracked
- **Total Views**: Number of times project was viewed
- **Total Clicks**: Clicks on project cards and CTAs
- **Average Time Spent**: Time users spend viewing project details
- **Conversion Rate**: Percentage of views that result in actions

### Charts & Visualizations
- **Time Series**: Views and engagement over time
- **Traffic Sources**: Pie chart of traffic origins
- **Engagement Metrics**: Interactive charts with filters
- **Real-time Updates**: Live data updates

## 🎨 Customization

### Adding New Projects

Edit `src/contexts/ProjectContext.js`:
```javascript
const newProject = {
  id: 'unique-project-id',
  title: 'Project Title',
  subtitle: 'Project Subtitle',
  description: 'Detailed description...',
  category: 'Category Name',
  year: '2024',
  client: 'Client Name',
  technologies: ['React', 'Node.js'],
  images: ['/images/project-1.jpg'],
  liveUrl: 'https://project.com',
  featured: true,
  color: '#6366f1',
  tags: ['Featured', 'Web App']
};
```

### Styling Customization

1. **Global Styles**: Edit `src/styles/global.css`
2. **Component Styles**: Each component uses styled-components
3. **Animations**: Customize Framer Motion and GSAP animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🔧 Key Components

### AnalyticsDashboard
- Real-time metrics display
- Interactive charts with Recharts
- Time-based filtering
- Performance indicators

### ProjectModal
- Full-screen immersive experience
- Smooth animations
- Integrated analytics
- Responsive design

### Custom Cursor
- Magnetic interactions
- Hover state responses
- Mobile-friendly (hidden on touch devices)

### Hero Section
- Particle system background
- Animated text effects
- Smooth scrolling indicators

## 📈 Analytics Events Tracked

### Automatic Events
- `Page View`: When users visit pages
- `Project Interaction`: When users interact with projects
- `Time Spent`: Duration on project pages
- `Conversion`: When users take desired actions

### Custom Events
- `modal_open`: Project modal opened
- `live_click`: Live site link clicked
- `case_study_click`: Case study link clicked

## 🎭 Animation Features

### Framer Motion
- Page transitions
- Component animations
- Gesture handling
- Layout animations

### GSAP
- Timeline animations
- Particle systems
- Complex sequences
- Performance optimized

## 🔧 Performance Optimizations

- **Lazy Loading**: Images and components
- **Code Splitting**: Automatic with React
- **Memoization**: React.memo and useMemo
- **Hardware Acceleration**: CSS transforms
- **Efficient Re-renders**: Optimized state updates

## 📞 Support

For questions or issues:
- Check component documentation
- Review analytics setup
- Test responsive design
- Verify environment variables
