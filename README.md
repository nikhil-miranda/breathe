# Breathe - Anxiety Relief & Mood Improvement App

A modern, responsive web application designed to help users manage anxiety, reduce panic attacks, and improve their overall mood through guided exercises and mindfulness techniques.

## Features

### 🫁 **Breathing Exercises**
- **Box Breathing (4-4-4-4)**: Equal counts for inhaling, holding, exhaling, and holding
- **Relaxing Breath (4-7-8)**: Calming technique with extended exhale
- **Simple Breathing (6-6)**: Basic in-and-out breathing pattern
- Customizable duration (1-10 minutes)
- Smooth 60fps animations with visual circle guide
- Real-time timer and progress tracking

### 🧘 **5-4-3-2-1 Grounding Technique**
- Interactive guided exercise to anchor users in the present moment
- Step-by-step progression through the five senses
- Input fields for personal responses
- Completion feedback and mood tracking

### 💆 **Progressive Muscle Relaxation**
- Systematic muscle group tension and release
- Visual body diagram with highlighted active areas
- Guided instructions for each muscle group
- Auto-progression with manual override option
- Progress tracking throughout the session

### 😊 **Mood Tracker**
- 5-level mood selection with emoji indicators
- Optional notes for context
- Visual mood history chart
- Local storage for persistent data
- Recent entries display

### 🚨 **Panic Attack Relief**
- Emergency modal with immediate access
- Quick breathing exercises
- Grounding techniques
- Positive affirmations
- Step-by-step crisis management

## Technical Features

### 🎨 **Modern Design**
- Clean, calming interface with gradient backgrounds
- Responsive design for desktop and mobile
- Smooth animations optimized for 60fps performance
- Accessibility features including keyboard navigation
- High contrast mode support

### 📱 **Progressive Web App (PWA)**
- Installable on mobile devices and desktop
- Offline functionality with service worker caching
- App-like experience with manifest file
- Fast loading and smooth performance

### 🔧 **Performance Optimized**
- CSS animations using hardware acceleration
- RequestAnimationFrame for smooth updates
- Efficient DOM manipulation
- Optimized asset loading
- Local storage for user data persistence

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Alternatively, serve the files using a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

### PWA Installation
- On mobile: Use "Add to Home Screen" option in your browser
- On desktop: Look for the install icon in the address bar
- The app will work offline once installed

## File Structure

```
breathe/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── manifest.json       # PWA manifest
├── sw.js              # Service worker for offline support
└── README.md          # This file
```

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Usage Guide

### Breathing Exercise
1. Navigate to the "Breathe" section
2. Choose your preferred breathing pattern
3. Set the duration using the slider
4. Click the animated circle or "Start" button
5. Follow the circle's expansion and contraction
6. The exercise will auto-complete after the set duration

### Grounding Exercise
1. Go to the "Grounding" section
2. Follow the step-by-step instructions
3. Fill in your responses for each sense category
4. Progress through all five senses
5. Provide feedback on how you feel after completion

### Progressive Relaxation
1. Access the "Relax" section
2. Get comfortable in a quiet space
3. Click "Start Relaxation"
4. Follow instructions for each muscle group
5. The body diagram will highlight the current focus area
6. Allow auto-progression or manually advance

### Mood Tracking
1. Visit the "Mood" section
2. Select your current mood level
3. Optionally add notes about your feelings
4. Save your entry to track patterns over time
5. View your mood history chart and recent entries

### Panic Attack Help
1. Click the red "Panic Attack Help" card on the home screen
2. Follow the emergency breathing exercise
3. Complete the quick grounding technique
4. Read positive affirmations
5. Use this tool whenever you feel overwhelmed

## Customization

The app can be easily customized by modifying:

- **Colors**: Update CSS variables in `styles.css`
- **Breathing patterns**: Modify timing in `script.js`
- **Exercise content**: Update HTML content and JavaScript logic
- **Animations**: Adjust CSS keyframes and transitions

## Privacy & Data

- All data is stored locally in your browser
- No personal information is transmitted to external servers
- Mood data and preferences persist between sessions
- Clear browser data to reset all stored information

## Contributing

This is an open-source project. Feel free to:
- Report bugs or suggest improvements
- Add new exercise types
- Improve accessibility features
- Optimize performance further

## License

This project is open source and available under the MIT License.

## Support

If you're experiencing a mental health crisis, please contact:
- **Emergency Services**: 911 (US) or your local emergency number
- **Crisis Text Line**: Text HOME to 741741
- **National Suicide Prevention Lifeline**: 988 (US)
- **Samaritans**: 116 123 (UK)

Remember: This app is a tool to help with everyday anxiety and stress. It's not a replacement for professional mental health treatment.

---

*Find your calm, one breath at a time.* 🌸
