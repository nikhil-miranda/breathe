// Breathe App - Anxiety Relief & Mood Improvement
// Main JavaScript file with optimized 60fps animations

class BreatheApp {
    constructor() {
        this.currentSection = 'home';
        this.breathingTimer = null;
        this.breathingDuration = 5; // minutes
        this.breathingPattern = '4-4-4-4';
        this.breathingActive = false;
        this.breathingStartTime = null;
        
        this.relaxationTimer = null;
        this.relaxationStep = 0;
        this.relaxationActive = false;
        
        this.groundingStep = 0;
        
        this.moodData = this.loadMoodData();
        this.currentTheme = this.loadTheme();
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupThemeToggle();
        this.setupBreathingControls();
        this.setupGroundingExercise();
        this.setupRelaxationExercise();
        this.setupMoodTracker();
        this.setupPanicModal();
        this.loadMoodHistory();
        
        // Performance optimizations
        this.setupRequestAnimationFrame();
        
        // Apply saved theme
        this.applyTheme(this.currentTheme);
        
        console.log('Breathe app initialized successfully');
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.navigateToSection(section);
            });
        });

        // Exercise cards navigation
        document.querySelectorAll('.exercise-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const exercise = e.currentTarget.dataset.exercise;
                if (exercise === 'panic') {
                    this.openPanicModal();
                } else {
                    this.navigateToSection(exercise);
                }
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePanicModal();
                this.stopBreathing();
                this.stopRelaxation();
            }
        });
    }

    navigateToSection(sectionId) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');

        this.currentSection = sectionId;

        // Initialize section-specific features
        if (sectionId === 'mood') {
            this.updateMoodChart();
        }
    }

    // ===== BREATHING EXERCISE =====
    setupBreathingControls() {
        const patternSelect = document.getElementById('breathing-pattern');
        const durationSlider = document.getElementById('duration-slider');
        const durationDisplay = document.getElementById('duration-display');
        const startBtn = document.getElementById('breathing-start-btn');
        const stopBtn = document.getElementById('breathing-stop-btn');
        const circle = document.querySelector('.breathing-circle');

        // Pattern change
        patternSelect.addEventListener('change', (e) => {
            this.breathingPattern = e.target.value;
        });

        // Duration slider
        durationSlider.addEventListener('input', (e) => {
            this.breathingDuration = parseInt(e.target.value);
            durationDisplay.textContent = `${this.breathingDuration} minute${this.breathingDuration !== 1 ? 's' : ''}`;
        });

        // Start breathing
        startBtn.addEventListener('click', () => {
            this.startBreathing();
        });

        // Stop breathing
        stopBtn.addEventListener('click', () => {
            this.stopBreathing();
        });

        // Circle click for quick start
        circle.addEventListener('click', () => {
            if (!this.breathingActive) {
                this.startBreathing();
            }
        });
    }

    startBreathing() {
        if (this.breathingActive) return;

        this.breathingActive = true;
        this.breathingStartTime = Date.now();
        
        const startBtn = document.getElementById('breathing-start-btn');
        const stopBtn = document.getElementById('breathing-stop-btn');
        const circle = document.querySelector('.breathing-circle');
        const breathingText = document.querySelector('.breathing-text');
        const instructionPhase = document.querySelector('.instruction-phase');

        // Update UI
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline-block';
        
        // Apply animation class based on pattern
        circle.classList.remove('animate', 'box-breathing', 'relaxing-breath', 'simple-breathing');
        
        switch(this.breathingPattern) {
            case '4-4-4-4':
                circle.classList.add('box-breathing');
                break;
            case '4-7-8':
                circle.classList.add('relaxing-breath');
                break;
            case '6-6':
                circle.classList.add('simple-breathing');
                break;
            default:
                circle.classList.add('animate');
        }

        // Start the breathing guidance
        this.runBreathingCycle();
        
        // Start timer display update
        this.updateBreathingTimer();
        
        // Auto-stop after duration
        this.breathingTimer = setTimeout(() => {
            this.stopBreathing();
            this.showBreathingComplete();
        }, this.breathingDuration * 60 * 1000);
    }

    runBreathingCycle() {
        if (!this.breathingActive) return;

        const breathingText = document.querySelector('.breathing-text');
        const instructionPhase = document.querySelector('.instruction-phase');
        
        let phases, timings;
        
        switch(this.breathingPattern) {
            case '4-4-4-4':
                phases = ['Breathe In', 'Hold', 'Breathe Out', 'Hold'];
                timings = [4000, 4000, 4000, 4000];
                break;
            case '4-7-8':
                phases = ['Breathe In', 'Hold', 'Breathe Out'];
                timings = [4000, 7000, 8000];
                break;
            case '6-6':
                phases = ['Breathe In', 'Breathe Out'];
                timings = [6000, 6000];
                break;
            default:
                phases = ['Breathe In', 'Breathe Out'];
                timings = [4000, 4000];
        }

        let currentPhase = 0;
        
        const cyclePhase = () => {
            if (!this.breathingActive) return;
            
            instructionPhase.textContent = phases[currentPhase];
            breathingText.textContent = phases[currentPhase];
            
            setTimeout(() => {
                currentPhase = (currentPhase + 1) % phases.length;
                cyclePhase();
            }, timings[currentPhase]);
        };
        
        cyclePhase();
    }

    updateBreathingTimer() {
        if (!this.breathingActive) return;

        const timerDisplay = document.querySelector('.timer-display');
        const elapsed = Math.floor((Date.now() - this.breathingStartTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        
        timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (this.breathingActive) {
            requestAnimationFrame(() => this.updateBreathingTimer());
        }
    }

    stopBreathing() {
        this.breathingActive = false;
        
        if (this.breathingTimer) {
            clearTimeout(this.breathingTimer);
            this.breathingTimer = null;
        }

        const startBtn = document.getElementById('breathing-start-btn');
        const stopBtn = document.getElementById('breathing-stop-btn');
        const circle = document.querySelector('.breathing-circle');
        const breathingText = document.querySelector('.breathing-text');
        const instructionPhase = document.querySelector('.instruction-phase');

        // Update UI
        startBtn.style.display = 'inline-block';
        stopBtn.style.display = 'none';
        
        // Remove animation classes
        circle.classList.remove('animate', 'box-breathing', 'relaxing-breath', 'simple-breathing');
        
        // Reset text
        breathingText.textContent = 'Breathe';
        instructionPhase.textContent = 'Click the circle to begin';
    }

    showBreathingComplete() {
        const instructionPhase = document.querySelector('.instruction-phase');
        instructionPhase.textContent = 'Great job! You completed your breathing exercise.';
        
        // Optional: Show completion animation or feedback
        this.showNotification('Breathing exercise completed! Well done.', 'success');
    }

    // ===== GROUNDING EXERCISE =====
    setupGroundingExercise() {
        document.querySelectorAll('.grounding-next-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('restart')) {
                    this.resetGroundingExercise();
                } else {
                    this.nextGroundingStep();
                }
            });
        });

        // Mood feedback buttons
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove previous selection
                document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
                // Select current
                e.target.classList.add('selected');
            });
        });
    }

    nextGroundingStep() {
        const currentStep = document.querySelector(`.grounding-step[data-step="${this.groundingStep}"]`);
        currentStep.classList.remove('active');
        
        this.groundingStep++;
        
        const nextStep = document.querySelector(`.grounding-step[data-step="${this.groundingStep}"]`);
        if (nextStep) {
            nextStep.classList.add('active');
        }
    }

    resetGroundingExercise() {
        // Reset all steps
        document.querySelectorAll('.grounding-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Clear all inputs
        document.querySelectorAll('.grounding-input').forEach(input => {
            input.value = '';
        });
        
        // Reset mood buttons
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Go back to first step
        this.groundingStep = 0;
        document.querySelector('.grounding-step[data-step="0"]').classList.add('active');
    }

    // ===== PROGRESSIVE RELAXATION =====
    setupRelaxationExercise() {
        const startBtn = document.getElementById('relaxation-start-btn');
        const nextBtn = document.getElementById('relaxation-next-btn');
        const stopBtn = document.getElementById('relaxation-stop-btn');

        startBtn.addEventListener('click', () => {
            this.startRelaxation();
        });

        nextBtn.addEventListener('click', () => {
            this.nextRelaxationStep();
        });

        stopBtn.addEventListener('click', () => {
            this.stopRelaxation();
        });
    }

    startRelaxation() {
        this.relaxationActive = true;
        this.relaxationStep = 0;
        
        const startBtn = document.getElementById('relaxation-start-btn');
        const nextBtn = document.getElementById('relaxation-next-btn');
        const stopBtn = document.getElementById('relaxation-stop-btn');

        startBtn.style.display = 'none';
        nextBtn.style.display = 'inline-block';
        stopBtn.style.display = 'inline-block';

        this.runRelaxationStep();
    }

    runRelaxationStep() {
        const bodyParts = [
            {
                part: 'head',
                title: 'Head and Face',
                instruction: 'Tense your facial muscles - scrunch your eyes, wrinkle your forehead, clench your jaw. Hold for 5 seconds, then release and feel the tension melt away.',
                tenseTime: 5000,
                relaxTime: 10000
            },
            {
                part: 'neck',
                title: 'Neck and Shoulders',
                instruction: 'Raise your shoulders to your ears and tense your neck muscles. Hold the tension for 5 seconds, then let your shoulders drop and feel the relief.',
                tenseTime: 5000,
                relaxTime: 10000
            },
            {
                part: 'arms',
                title: 'Arms and Hands',
                instruction: 'Make fists and tense your arms, pulling them tight against your body. Hold for 5 seconds, then release and let your arms fall naturally.',
                tenseTime: 5000,
                relaxTime: 10000
            },
            {
                part: 'chest',
                title: 'Chest and Back',
                instruction: 'Take a deep breath and arch your back slightly, tensing your chest muscles. Hold for 5 seconds, then exhale and relax completely.',
                tenseTime: 5000,
                relaxTime: 10000
            },
            {
                part: 'abdomen',
                title: 'Abdomen',
                instruction: 'Tighten your stomach muscles as if someone is about to touch your belly. Hold for 5 seconds, then release and breathe normally.',
                tenseTime: 5000,
                relaxTime: 10000
            },
            {
                part: 'legs',
                title: 'Legs and Feet',
                instruction: 'Point your toes and tense your leg muscles from your thighs to your calves. Hold for 5 seconds, then relax and feel the heaviness.',
                tenseTime: 5000,
                relaxTime: 10000
            }
        ];

        if (this.relaxationStep >= bodyParts.length) {
            this.completeRelaxation();
            return;
        }

        const currentPart = bodyParts[this.relaxationStep];
        const title = document.getElementById('relaxation-title');
        const instruction = document.getElementById('relaxation-instruction');
        const nextBtn = document.getElementById('relaxation-next-btn');
        
        // Update UI
        title.textContent = currentPart.title;
        instruction.textContent = currentPart.instruction;
        
        // Highlight current body part
        document.querySelectorAll('.body-part').forEach(part => {
            part.classList.remove('active', 'completed');
        });
        
        const bodyPartElement = document.querySelector(`[data-part="${currentPart.part}"]`);
        bodyPartElement.classList.add('active');
        
        // Update progress
        this.updateRelaxationProgress();
        
        // Auto-advance after instruction time
        let countdown = 15;
        nextBtn.textContent = `Next (${countdown}s)`;
        
        const countdownTimer = setInterval(() => {
            countdown--;
            nextBtn.textContent = `Next (${countdown}s)`;
            
            if (countdown <= 0) {
                clearInterval(countdownTimer);
                nextBtn.textContent = 'Next';
            }
        }, 1000);
        
        this.relaxationTimer = setTimeout(() => {
            clearInterval(countdownTimer);
            if (this.relaxationActive) {
                this.nextRelaxationStep();
            }
        }, 15000);
    }

    nextRelaxationStep() {
        if (this.relaxationTimer) {
            clearTimeout(this.relaxationTimer);
        }
        
        // Mark current step as completed
        const bodyParts = document.querySelectorAll('.body-part');
        if (bodyParts[this.relaxationStep]) {
            bodyParts[this.relaxationStep].classList.remove('active');
            bodyParts[this.relaxationStep].classList.add('completed');
        }
        
        this.relaxationStep++;
        this.runRelaxationStep();
    }

    updateRelaxationProgress() {
        const progressFill = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-text');
        const progress = (this.relaxationStep / 6) * 100;
        
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${this.relaxationStep} of 6 complete`;
    }

    completeRelaxation() {
        const title = document.getElementById('relaxation-title');
        const instruction = document.getElementById('relaxation-instruction');
        
        title.textContent = 'Relaxation Complete';
        instruction.textContent = 'Take a moment to notice how your body feels now. You\'ve successfully released tension from every muscle group.';
        
        this.updateRelaxationProgress();
        this.stopRelaxation();
        this.showNotification('Progressive relaxation completed! Your body should feel much more relaxed.', 'success');
    }

    stopRelaxation() {
        this.relaxationActive = false;
        
        if (this.relaxationTimer) {
            clearTimeout(this.relaxationTimer);
            this.relaxationTimer = null;
        }

        const startBtn = document.getElementById('relaxation-start-btn');
        const nextBtn = document.getElementById('relaxation-next-btn');
        const stopBtn = document.getElementById('relaxation-stop-btn');

        startBtn.style.display = 'inline-block';
        nextBtn.style.display = 'none';
        stopBtn.style.display = 'none';
        
        // Reset body parts
        document.querySelectorAll('.body-part').forEach(part => {
            part.classList.remove('active');
        });
        
        // Reset progress if not completed
        if (this.relaxationStep < 6) {
            this.relaxationStep = 0;
            this.updateRelaxationProgress();
            document.getElementById('relaxation-title').textContent = 'Ready to Begin';
            document.getElementById('relaxation-instruction').textContent = 'Get comfortable in your chair or lying down. We\'ll guide you through each muscle group.';
        }
    }

    // ===== MOOD TRACKER =====
    setupMoodTracker() {
        // Mood selection
        document.querySelectorAll('.mood-option').forEach(option => {
            option.addEventListener('click', (e) => {
                document.querySelectorAll('.mood-option').forEach(opt => opt.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
            });
        });

        // Save mood
        document.getElementById('save-mood-btn').addEventListener('click', () => {
            this.saveMoodEntry();
        });
    }

    saveMoodEntry() {
        const selectedMood = document.querySelector('.mood-option.selected');
        const notes = document.getElementById('mood-notes').value;
        
        if (!selectedMood) {
            this.showNotification('Please select a mood level first.', 'warning');
            return;
        }

        const moodEntry = {
            id: Date.now(),
            mood: parseInt(selectedMood.dataset.mood),
            notes: notes,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        this.moodData.push(moodEntry);
        this.saveMoodData();
        this.displayMoodEntries();
        this.updateMoodChart();
        
        // Reset form
        document.querySelectorAll('.mood-option').forEach(opt => opt.classList.remove('selected'));
        document.getElementById('mood-notes').value = '';
        
        this.showNotification('Mood entry saved successfully!', 'success');
    }

    loadMoodData() {
        const saved = localStorage.getItem('breathe-mood-data');
        return saved ? JSON.parse(saved) : [];
    }

    saveMoodData() {
        localStorage.setItem('breathe-mood-data', JSON.stringify(this.moodData));
    }

    displayMoodEntries() {
        const container = document.getElementById('mood-entries');
        const recentEntries = this.moodData.slice(-10).reverse(); // Show last 10 entries
        
        container.innerHTML = recentEntries.map(entry => {
            const moodEmojis = ['😰', '😟', '😐', '🙂', '😊'];
            return `
                <div class="mood-entry">
                    <div class="mood-entry-header">
                        <span class="mood-entry-emoji">${moodEmojis[entry.mood - 1]}</span>
                        <span class="mood-entry-date">${entry.date} at ${entry.time}</span>
                    </div>
                    ${entry.notes ? `<div class="mood-entry-notes">"${entry.notes}"</div>` : ''}
                </div>
            `;
        }).join('');
    }

    updateMoodChart() {
        const canvas = document.getElementById('mood-chart');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = 400;
        canvas.height = 200;
        
        if (this.moodData.length === 0) {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            ctx.fillStyle = isDark ? '#d1d5db' : '#6b7280';
            ctx.font = '16px Inter';
            ctx.textAlign = 'center';
            ctx.fillText('No mood data yet', canvas.width / 2, canvas.height / 2);
            return;
        }

        // Get last 7 days of data
        const last7Days = this.moodData.slice(-7);
        const padding = 40;
        const chartWidth = canvas.width - (padding * 2);
        const chartHeight = canvas.height - (padding * 2);
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw background
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle = isDark ? '#1f2937' : '#f9fafb';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (last7Days.length > 1) {
            // Draw line chart
            ctx.strokeStyle = '#6366f1';
            ctx.lineWidth = 3;
            ctx.beginPath();
            
            last7Days.forEach((entry, index) => {
                const x = padding + (index / (last7Days.length - 1)) * chartWidth;
                const y = padding + ((5 - entry.mood) / 4) * chartHeight;
                
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            
            ctx.stroke();
            
            // Draw points
            ctx.fillStyle = '#6366f1';
            last7Days.forEach((entry, index) => {
                const x = padding + (index / (last7Days.length - 1)) * chartWidth;
                const y = padding + ((5 - entry.mood) / 4) * chartHeight;
                
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, 2 * Math.PI);
                ctx.fill();
            });
        }
        
        // Draw axes
        ctx.strokeStyle = isDark ? '#374151' : '#d1d5db';
        ctx.lineWidth = 1;
        
        // Y-axis
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.stroke();
        
        // X-axis
        ctx.beginPath();
        ctx.moveTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.stroke();
        
        // Y-axis labels
        ctx.fillStyle = isDark ? '#d1d5db' : '#6b7280';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        const moodLabels = ['Great', 'Good', 'Neutral', 'Anxious', 'Very Anxious'];
        moodLabels.forEach((label, index) => {
            const y = padding + (index / 4) * chartHeight + 4;
            ctx.fillText(label, padding - 5, y);
        });
    }

    loadMoodHistory() {
        this.displayMoodEntries();
        this.updateMoodChart();
    }

    // ===== PANIC ATTACK MODAL =====
    setupPanicModal() {
        const modal = document.getElementById('panic-modal');
        const closeBtn = document.querySelector('.modal-close');
        
        closeBtn.addEventListener('click', () => {
            this.closePanicModal();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closePanicModal();
            }
        });
        
        // Panic step navigation
        document.querySelectorAll('.panic-next-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.nextPanicStep();
            });
        });
    }

    openPanicModal() {
        const modal = document.getElementById('panic-modal');
        modal.classList.add('active');
        
        // Reset panic steps
        document.querySelectorAll('.panic-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector('.panic-step[data-panic-step="0"]').classList.add('active');
        
        // Clear inputs
        document.querySelectorAll('.panic-input').forEach(input => {
            input.value = '';
        });
    }

    closePanicModal() {
        const modal = document.getElementById('panic-modal');
        modal.classList.remove('active');
    }

    nextPanicStep() {
        const currentStep = document.querySelector('.panic-step.active');
        const currentStepNum = parseInt(currentStep.dataset.panicStep);
        
        currentStep.classList.remove('active');
        
        const nextStep = document.querySelector(`.panic-step[data-panic-step="${currentStepNum + 1}"]`);
        if (nextStep) {
            nextStep.classList.add('active');
        } else {
            // Completed panic help
            this.closePanicModal();
            this.showNotification('You did great! Remember, you are safe and this feeling will pass.', 'success');
        }
    }

    // ===== THEME MANAGEMENT =====
    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = document.getElementById('theme-icon');
        
        themeToggle.addEventListener('click', () => {
            this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
            this.applyTheme(this.currentTheme);
            this.saveTheme(this.currentTheme);
        });
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('breathe-theme');
        return savedTheme || 'light';
    }

    saveTheme(theme) {
        localStorage.setItem('breathe-theme', theme);
    }

    applyTheme(theme) {
        const themeIcon = document.getElementById('theme-icon');
        
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
        } else {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
        }
        
        this.currentTheme = theme;
    }

    // ===== UTILITY FUNCTIONS =====
    setupRequestAnimationFrame() {
        // Polyfill for older browsers
        if (!window.requestAnimationFrame) {
            window.requestAnimationFrame = function(callback) {
                return setTimeout(callback, 1000 / 60);
            };
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#6366f1'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        // Add animation styles if not already present
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Performance monitoring
    measurePerformance(name, fn) {
        const start = performance.now();
        const result = fn();
        const end = performance.now();
        console.log(`${name} took ${end - start} milliseconds`);
        return result;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.breatheApp = new BreatheApp();
});

// Service Worker registration for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
