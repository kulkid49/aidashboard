// Global variables
let currentPersona = 'processor';
let navOpen = false;

// DOM Elements
const navToggle = document.getElementById('navToggle');
const navSidebar = document.querySelector('.nav-sidebar');
const userAvatar = document.getElementById('userAvatar');
const userDropdown = document.getElementById('userDropdown');

// Utility functions
function animateValue(element, start, end, duration, isDecimal = false) {
    const startTime = performance.now();
    const endTime = startTime + duration;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        let current;
        if (isDecimal) {
            current = (start + (end - start) * progress).toFixed(1);
        } else {
            current = Math.floor(start + (end - start) * progress);
        }
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Navigation functions
function toggleNav() {
    navOpen = !navOpen;
    navSidebar.classList.toggle('active', navOpen);
}

// User profile functions
function toggleUserDropdown() {
    const isActive = userDropdown.classList.contains('active');
    userDropdown.classList.toggle('active', !isActive);
    userAvatar.setAttribute('aria-expanded', !isActive);
}

function changePersona(persona) {
    currentPersona = persona;
    const userInfo = userDropdown.querySelector('.user-info strong');
    
    switch(persona) {
        case 'processor':
            userInfo.textContent = 'AP Processor';
            break;
        case 'manager':
            userInfo.textContent = 'AP Manager';
            break;
        case 'admin':
            userInfo.textContent = 'System Admin';
            break;
    }
    
    toggleUserDropdown();
    
    // Simulate persona-based UI changes
    console.log(`Switched to ${persona} persona`);
}

// Chart functions
function drawExceptionChart() {
    const canvas = document.getElementById('exceptionChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;
    
    // Mock data for exception distribution
    const data = [
        { label: 'Missing PO', value: 30, color: '#d83b01' },
        { label: 'Price Difference', value: 25, color: '#ff8c00' },
        { label: 'Quantity Mismatch', value: 20, color: '#107c10' },
        { label: 'Vendor Issues', value: 15, color: '#0070F2' },
        { label: 'Other', value: 10, color: '#605e5c' }
    ];
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw pie chart
    let currentAngle = -Math.PI / 2;
    const total = data.reduce((sum, item) => sum + item.value, 0);
    
    data.forEach((item, index) => {
        const sliceAngle = (item.value / total) * 2 * Math.PI;
        
        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();
        
        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
        const labelY = centerY + Math.sin(labelAngle) * (radius + 30);
        
        ctx.fillStyle = '#323130';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(`${item.label} (${item.value}%)`, labelX, labelY);
        
        currentAngle += sliceAngle;
    });
    
    // Draw center circle for aesthetic
    ctx.beginPath();
    ctx.arc(centerX, centerY, 40, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e1dfdd';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawTrendChart() {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const padding = 40;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;
    
    // Mock data for automation vs manual trend
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'];
    const automationData = [65, 70, 75, 80, 85, 92];
    const manualData = [35, 30, 25, 20, 15, 8];
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw axes
    ctx.strokeStyle = '#e1dfdd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
    
    // Draw grid lines
    ctx.strokeStyle = '#f3f2f1';
    for (let i = 1; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw automation line
    ctx.strokeStyle = '#107c10';
    ctx.lineWidth = 3;
    ctx.beginPath();
    automationData.forEach((value, index) => {
        const x = padding + (chartWidth / (weeks.length - 1)) * index;
        const y = canvas.height - padding - (value / 100) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillStyle = '#107c10';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
    ctx.stroke();
    
    // Draw manual line
    ctx.strokeStyle = '#d83b01';
    ctx.lineWidth = 3;
    ctx.beginPath();
    manualData.forEach((value, index) => {
        const x = padding + (chartWidth / (weeks.length - 1)) * index;
        const y = canvas.height - padding - (value / 100) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillStyle = '#d83b01';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
    ctx.stroke();
    
    // Draw labels
    ctx.fillStyle = '#605e5c';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    weeks.forEach((week, index) => {
        const x = padding + (chartWidth / (weeks.length - 1)) * index;
        ctx.fillText(week, x, canvas.height - padding + 20);
    });
    
    // Draw legend
    const legendY = 20;
    const legendX = canvas.width - 150;
    
    // Automation legend
    ctx.fillStyle = '#107c10';
    ctx.fillRect(legendX, legendY, 12, 12);
    ctx.fillStyle = '#323130';
    ctx.font = '12px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('Automation', legendX + 20, legendY + 10);
    
    // Manual legend
    ctx.fillStyle = '#d83b01';
    ctx.fillRect(legendX, legendY + 20, 12, 12);
    ctx.fillStyle = '#323130';
    ctx.fillText('Manual', legendX + 20, legendY + 30);
}

// KPI animation
function animateKPIs() {
    const kpiValues = document.querySelectorAll('.kpi-value');
    kpiValues.forEach(element => {
        const target = parseFloat(element.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        animateValue(element, 0, target, 2000, isDecimal);
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Navigation toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleNav);
    }
    
    // User profile dropdown
    if (userAvatar) {
        userAvatar.addEventListener('click', toggleUserDropdown);
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userAvatar.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('active');
                userAvatar.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // Persona switching
    document.querySelectorAll('.persona-option').forEach(button => {
        button.addEventListener('click', function() {
            const persona = this.getAttribute('data-persona');
            changePersona(persona);
        });
    });
    
    // Initialize charts
    setTimeout(() => {
        drawExceptionChart();
        drawTrendChart();
        animateKPIs();
    }, 500);
    
    // Handle window resize
    window.addEventListener('resize', function() {
        drawExceptionChart();
        drawTrendChart();
    });
});

// Additional utility functions for other pages
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

function getConfidenceColor(confidence) {
    if (confidence >= 80) return 'confidence-high';
    if (confidence >= 50) return 'confidence-medium';
    return 'confidence-low';
}

// Export functions for use in other pages
window.AIPortal = {
    formatCurrency,
    formatDate,
    getConfidenceColor,
    currentPersona
};