// Views Definitions
const views = {
    'dashboard': `
        <div class="view-header">
            <h1>Crisis Coordination Dashboard</h1>
            <p>Real-time overview of facility status and active incidents.</p>
        </div>
        
        <div class="grid-cols-3">
            <div class="glass-card stat-card">
                <div class="stat-icon danger">
                    <i data-lucide="flame"></i>
                </div>
                <div class="stat-details">
                    <h3>2</h3>
                    <p>Active Incidents</p>
                </div>
            </div>
            <div class="glass-card stat-card">
                <div class="stat-icon warning">
                    <i data-lucide="users"></i>
                </div>
                <div class="stat-details">
                    <h3>145</h3>
                    <p>People in Safe Zones</p>
                </div>
            </div>
            <div class="glass-card stat-card">
                <div class="stat-icon success">
                    <i data-lucide="shield-check"></i>
                </div>
                <div class="stat-details">
                    <h3>12</h3>
                    <p>Responders Active</p>
                </div>
            </div>
        </div>

        <div class="grid-cols-2">
            <div class="glass-card">
                <h2>Facility Map (Live Tracking)</h2>
                <p>Live tracking of safe zones, evacuees, and responders.</p>
                <div class="map-container" id="dashboard-map">
                    <!-- Simulated Map Overlay -->
                    <div class="map-placeholder" style="z-index: 1;">
                        <i data-lucide="map" size="48"></i>
                        <span>Interactive 3D Floor Plan</span>
                    </div>
                    <!-- Fixed Hazard Marker -->
                    <div class="tracking-dot dot-danger" style="top: 30%; left: 40%; width: 24px; height: 24px;">
                        <i data-lucide="flame" style="position: absolute; top: -20px; left: -8px; color: var(--danger);" size="24"></i>
                    </div>
                    <!-- Live tracking dots will be injected here by JS -->
                </div>
                <div style="margin-top: 1rem; display: flex; gap: 1rem; font-size: 0.8rem; justify-content: center;">
                    <span style="display: flex; align-items: center; gap: 0.25rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--success); display: inline-block;"></span> Evacuees</span>
                    <span style="display: flex; align-items: center; gap: 0.25rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-primary); display: inline-block;"></span> Responders</span>
                    <span style="display: flex; align-items: center; gap: 0.25rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--danger); display: inline-block;"></span> Hazard Area</span>
                </div>
            </div>
            
            <div class="glass-card">
                <h2>Live Incident Feed</h2>
                <div class="incident-list" id="incident-list">
                    <div class="incident-item">
                        <div class="incident-info">
                            <h4><i data-lucide="flame" size="16"></i> Fire Reported <span class="badge danger">Critical</span></h4>
                            <p>Sector B, 4th Floor - Room 412</p>
                            <p style="color: var(--text-secondary); font-size: 0.8rem; margin-top: 0.5rem;">2 mins ago • Guest Report</p>
                        </div>
                    </div>
                    <div class="incident-item">
                        <div class="incident-info">
                            <h4><i data-lucide="activity" size="16"></i> Medical Emergency <span class="badge warning" style="background: var(--warning-bg); color: var(--warning);">High</span></h4>
                            <p>Lobby, Near Main Entrance</p>
                            <p style="color: var(--text-secondary); font-size: 0.8rem; margin-top: 0.5rem;">15 mins ago • Staff Report</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    'guest-portal': `
        <div class="guest-hero glass-card">
            <i data-lucide="shield-alert" size="64" color="var(--danger)" style="margin-bottom: 1rem;"></i>
            <h1>Emergency Assistance</h1>
            <p>If you are in immediate danger, trigger an alert to notify on-site staff and first responders instantly.</p>
            <button class="btn btn-danger emergency-button" id="open-report-modal" style="margin-top: 1.5rem;">
                <i data-lucide="siren"></i> Request Immediate Help
            </button>
        </div>

        <div class="grid-cols-2">
            <div class="glass-card">
                <h2>Your Current Status</h2>
                <div style="padding: 1rem; background: var(--success-bg); border: 1px solid var(--success); border-radius: 0.5rem; display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                    <i data-lucide="check-circle-2" color="var(--success)" size="32"></i>
                    <div>
                        <h3 style="color: var(--success); margin-bottom: 0;">Marked as Safe</h3>
                        <p style="margin-bottom: 0;">You have checked in at Assembly Point A.</p>
                    </div>
                </div>
                
                <h3>Evacuation Instructions</h3>
                <ul style="list-style-position: inside; color: var(--text-secondary); line-height: 2;">
                    <li>Stay calm and proceed to the nearest marked exit.</li>
                    <li>Do not use elevators during a fire emergency.</li>
                    <li>Follow instructions from designated floor wardens.</li>
                </ul>
            </div>
            
            <div class="glass-card">
                <h2>Evacuation Map</h2>
                <div class="map-container" style="height: 250px;">
                    <div class="map-placeholder">
                        <i data-lucide="footprints" size="48"></i>
                        <span>Route to Assembly Point A</span>
                    </div>
                    <!-- Simulated live dot for the guest -->
                    <div class="tracking-dot dot-person" style="top: 80%; left: 50%;"></div>
                </div>
            </div>
        </div>
    `,
    'responder-view': `
        <div class="view-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div>
                <h1>First Responder Sync</h1>
                <p>Live triage and tactical information for emergency personnel.</p>
            </div>
            <div style="display: flex; gap: 1rem;">
                <button class="btn btn-outline"><i data-lucide="radio"></i> Comm Channel</button>
                <button class="btn btn-primary"><i data-lucide="check-square"></i> Mark Area Clear</button>
            </div>
        </div>

        <div class="grid-cols-3">
            <div class="glass-card triage-card triage-critical">
                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                    <h3>Sector B Fire</h3>
                    <span class="badge danger">Active</span>
                </div>
                <p><strong>Location:</strong> 4th Floor, Room 412</p>
                <p><strong>Status:</strong> Evacuating</p>
                <p><strong>Hazards:</strong> Heavy Smoke</p>
                <button class="btn btn-outline w-100" style="margin-top: 1rem;">View Details</button>
            </div>
            
            <div class="glass-card triage-card triage-moderate">
                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                    <h3>Medical Support</h3>
                    <span class="badge" style="background: var(--warning-bg); color: var(--warning);">En Route</span>
                </div>
                <p><strong>Location:</strong> Main Lobby</p>
                <p><strong>Status:</strong> Paramedics dispatched</p>
                <p><strong>Details:</strong> Guest shortness of breath</p>
                <button class="btn btn-outline w-100" style="margin-top: 1rem;">View Details</button>
            </div>
            
            <div class="glass-card triage-card triage-safe">
                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                    <h3>Evacuation Zone A</h3>
                    <span class="badge" style="background: var(--success-bg); color: var(--success);">Secured</span>
                </div>
                <p><strong>Location:</strong> South Parking Lot</p>
                <p><strong>Headcount:</strong> 145 / 150</p>
                <p><strong>Coordinator:</strong> John D.</p>
                <button class="btn btn-outline w-100" style="margin-top: 1rem;">Manage Zone</button>
            </div>
        </div>
    `
};

// State Management
let currentView = 'dashboard';
let isAlertActive = false;
let selectedIncidentType = null;
let trackingInterval = null;

// DOM Elements
const mainContent = document.getElementById('main-content');
const navBtns = document.querySelectorAll('.nav-btn');
const globalAlert = document.getElementById('global-alert');
const closeAlertBtn = document.getElementById('close-alert-btn');
const triggerAlarmBtn = document.getElementById('trigger-alarm-btn');
const reportModal = document.getElementById('report-modal');
const closeReportModalBtn = document.getElementById('close-report-modal');
const reportForm = document.getElementById('report-form');
const typeBtns = document.querySelectorAll('.type-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');

// Initialize Application
function init() {
    renderView(currentView);
    setupEventListeners();
    lucide.createIcons(); // Initialize icons
}

// Live Tracking Simulation Logic
function startLiveTracking() {
    const map = document.getElementById('dashboard-map');
    if (!map) return;

    // Create 15 evacuees and 3 responders
    const entities = [];
    for (let i = 0; i < 15; i++) {
        entities.push(createTrackingDot(map, 'dot-person'));
    }
    for (let i = 0; i < 3; i++) {
        entities.push(createTrackingDot(map, 'dot-responder'));
    }

    // Animate them every second
    trackingInterval = setInterval(() => {
        entities.forEach(entity => {
            // Move randomly by -5% to 5%
            const dx = (Math.random() - 0.5) * 10;
            const dy = (Math.random() - 0.5) * 10;

            let newX = entity.x + dx;
            let newY = entity.y + dy;

            // Keep within bounds
            newX = Math.max(5, Math.min(95, newX));
            newY = Math.max(5, Math.min(95, newY));

            // If it's an evacuee, drift them slowly towards the bottom right (Safe Zone)
            if (entity.el.classList.contains('dot-person')) {
                newX += 1;
                newY += 1;
            } else {
                // Responders drift towards the hazard (top left 30% 40%)
                newX += (40 - newX) * 0.1;
                newY += (30 - newY) * 0.1;
            }

            // Keep within bounds again after drift
            newX = Math.max(5, Math.min(95, newX));
            newY = Math.max(5, Math.min(95, newY));

            entity.x = newX;
            entity.y = newY;

            entity.el.style.left = `${newX}%`;
            entity.el.style.top = `${newY}%`;
        });
    }, 1000);
}

function createTrackingDot(map, className) {
    const el = document.createElement('div');
    el.className = `tracking-dot ${className}`;

    // Initial random position
    const x = 10 + Math.random() * 80;
    const y = 10 + Math.random() * 80;

    el.style.left = `${x}%`;
    el.style.top = `${y}%`;

    map.appendChild(el);
    return { el, x, y };
}

function stopLiveTracking() {
    if (trackingInterval) {
        clearInterval(trackingInterval);
        trackingInterval = null;
    }
}

// Render View
function renderView(viewName) {
    // Clean up previous view logic
    stopLiveTracking();

    if (views[viewName]) {
        mainContent.innerHTML = `<div class="view active">${views[viewName]}</div>`;
        lucide.createIcons(); // Re-initialize icons for new content

        // Setup view-specific event listeners
        if (viewName === 'guest-portal') {
            const openModalBtn = document.getElementById('open-report-modal');
            if (openModalBtn) {
                openModalBtn.addEventListener('click', openReportModal);
            }
        } else if (viewName === 'dashboard') {
            startLiveTracking();
        }
    }
}

// Setup Global Event Listeners
function setupEventListeners() {
    // Navigation
    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            navBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');

            // Switch view
            const targetView = e.currentTarget.getAttribute('data-target');
            if (targetView !== currentView) {
                currentView = targetView;
                renderView(currentView);
            }

            // Close mobile menu if open
            if (navMenu && window.innerWidth <= 768) {
                navMenu.classList.remove('open');
            }
        });
    });

    // Mobile Menu Toggle
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
    }

    // Alert Banner
    triggerAlarmBtn.addEventListener('click', () => {
        globalAlert.classList.remove('hidden');
        isAlertActive = true;

        // Add a pulse effect to the button temporarily
        triggerAlarmBtn.innerHTML = '<i data-lucide="siren"></i> Alarm Triggered';
        triggerAlarmBtn.style.backgroundColor = '#b91c1c';
        lucide.createIcons();

        setTimeout(() => {
            triggerAlarmBtn.innerHTML = '<i data-lucide="bell-ring"></i> Trigger General Alarm';
            triggerAlarmBtn.style.backgroundColor = '';
            lucide.createIcons();
        }, 3000);
    });

    closeAlertBtn.addEventListener('click', () => {
        globalAlert.classList.add('hidden');
        isAlertActive = false;
    });

    // Report Modal
    closeReportModalBtn.addEventListener('click', closeReportModal);

    // Incident Type Selection
    typeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            typeBtns.forEach(b => b.classList.remove('selected'));
            e.currentTarget.classList.add('selected');
            selectedIncidentType = e.currentTarget.getAttribute('data-type');
        });
    });

    // Form Submission
    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const location = document.getElementById('location').value;
        const details = document.getElementById('details').value;

        if (!selectedIncidentType) {
            alert('Please select an incident type.');
            return;
        }

        // Show success and close modal
        alert('Incident reported successfully. Emergency services have been notified.');
        closeReportModal();
        reportForm.reset();

        // Switch to dashboard tab seamlessly
        navBtns.forEach(b => b.classList.remove('active'));
        const dashBtn = document.querySelector('[data-target="dashboard"]');
        if (dashBtn) dashBtn.classList.add('active');
        currentView = 'dashboard';
        renderView(currentView);

        // Simulate adding to dashboard feed
        setTimeout(() => {
            const list = document.getElementById('incident-list');
            if (list) {
                const newItem = document.createElement('div');
                newItem.className = 'incident-item';
                // Determine icon safely
                let iconName = 'shield';
                if (selectedIncidentType === 'fire') iconName = 'flame';
                if (selectedIncidentType === 'medical') iconName = 'activity';

                newItem.innerHTML = `
                    <div class="incident-info">
                        <h4><i data-lucide="${iconName}" size="16"></i> New Report <span class="badge danger">Just Now</span></h4>
                        <p>${location}</p>
                        <p style="color: var(--text-secondary); font-size: 0.8rem; margin-top: 0.5rem;">${details || 'No additional details provided'}</p>
                    </div>
                `;
                list.prepend(newItem);
                lucide.createIcons();
            }
        }, 500);

        typeBtns.forEach(b => b.classList.remove('selected'));
        selectedIncidentType = null;
    });

    // Close modal on outside click
    reportModal.addEventListener('click', (e) => {
        if (e.target === reportModal) {
            closeReportModal();
        }
    });
}

function openReportModal() {
    reportModal.classList.remove('hidden');
}

function closeReportModal() {
    reportModal.classList.add('hidden');
}

// Boot the app
document.addEventListener('DOMContentLoaded', init);
