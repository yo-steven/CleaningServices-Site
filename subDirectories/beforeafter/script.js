
// Global variables
let currentImageIndex = 0;
let totalImages = 0;
let imageData = [];
let isDragging = false;

// DOM elements
const beforeImg = document.getElementById('beforeImg');
const afterImg = document.getElementById('afterImg');
const sliderHandle = document.querySelector('.sliderHandle');
const beforeAfterSlider = document.querySelector('.beforeAfterSlider');
const currentIndexSpan = document.getElementById('currentIndex');
const totalImagesSpan = document.getElementById('totalImages');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const thumbnailContainer = document.getElementById('thumbnailContainer');
const gridContainer = document.getElementById('gridContainer');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.closeModal');
const modeBtns = document.querySelectorAll('.modeBtn');
const comparisonView = document.querySelector('.comparisonView');
const gridView = document.querySelector('.gridView');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadImages();
    initializeEventListeners();
    initializeSlider();
});

// Load images dynamically
async function loadImages() {
    const imageNumbers = [];
    let i = 1;
    
    // Try to load images until we can't find any more
    while (true) {
        try {
            const response = await fetch(`/beforeafter/images/${i}.jpeg`);
            if (response.ok) {
                imageNumbers.push(i);
                i++;
            } else {
                break;
            }
        } catch (error) {
            break;
        }
    }
    
    // Create image data array
    imageData = imageNumbers.map(num => ({
        id: num,
        before: `/beforeafter/images/${num}.jpeg`,
        after: `/beforeafter/images/${num}-clean.jpeg`,
        category: 'all' // You can extend this to categorize images
    }));
    
    totalImages = imageData.length;
    totalImagesSpan.textContent = totalImages;
    
    if (totalImages > 0) {
        loadCurrentImage();
        createThumbnails();
        createGridItems();
        updateNavigationButtons();
    }
}

// Load current image
function loadCurrentImage() {
    if (imageData.length === 0) return;
    
    const currentImage = imageData[currentImageIndex];
    beforeImg.src = currentImage.before;
    afterImg.src = currentImage.after;
    currentIndexSpan.textContent = currentImageIndex + 1;
    
    // Update active thumbnail
    updateActiveThumbnail();
}

// Create thumbnails
function createThumbnails() {
    thumbnailContainer.innerHTML = '';
    
    imageData.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail';
        if (index === currentImageIndex) {
            thumbnail.classList.add('active');
        }
        
        const img = document.createElement('img');
        img.src = image.after;
        img.alt = `Thumbnail ${index + 1}`;
        
        thumbnail.appendChild(img);
        thumbnail.addEventListener('click', () => {
            currentImageIndex = index;
            loadCurrentImage();
            updateNavigationButtons();
        });
        
        thumbnailContainer.appendChild(thumbnail);
    });
}

// Create grid items
function createGridItems() {
    gridContainer.innerHTML = '';
    
    imageData.forEach((image, index) => {
        const gridItem = document.createElement('div');
        gridItem.className = 'gridItem';
        
        const beforeImg = document.createElement('img');
        beforeImg.src = image.before;
        beforeImg.alt = `Before image ${index + 1}`;
        
        const afterImg = document.createElement('img');
        afterImg.src = image.after;
        afterImg.alt = `After image ${index + 1}`;
        
        const content = document.createElement('div');
        content.className = 'gridItemContent';
        
        const title = document.createElement('div');
        title.className = 'gridItemTitle';
        title.textContent = `Transformation ${index + 1}`;
        
        const type = document.createElement('div');
        type.className = 'gridItemType';
        type.textContent = 'Before & After';
        
        content.appendChild(title);
        content.appendChild(type);
        
        // Create before/after container
        const beforeAfterContainer = document.createElement('div');
        beforeAfterContainer.style.cssText = `
            position: relative;
            height: 200px;
            overflow: hidden;
            cursor: pointer;
        `;
        
        beforeImg.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        `;
        
        afterImg.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            clip-path: polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%);
        `;
        
        beforeAfterContainer.appendChild(beforeImg);
        beforeAfterContainer.appendChild(afterImg);
        
        gridItem.appendChild(beforeAfterContainer);
        gridItem.appendChild(content);
        
        // Add hover effect for grid items
        let hoverTimeout;
        beforeAfterContainer.addEventListener('mouseenter', () => {
            hoverTimeout = setTimeout(() => {
                afterImg.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
            }, 300);
        });
        
        beforeAfterContainer.addEventListener('mouseleave', () => {
            clearTimeout(hoverTimeout);
            afterImg.style.clipPath = 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)';
        });
        
        // Add click to view in modal
        gridItem.addEventListener('click', () => {
            showModal(image.after);
        });
        
        gridContainer.appendChild(gridItem);
    });
}

// Initialize slider functionality
function initializeSlider() {
    let sliderPosition = 50; // Start at 50%
    
    function updateSlider(percentage) {
        sliderPosition = Math.max(0, Math.min(100, percentage));
        sliderHandle.style.left = sliderPosition + '%';
        afterImg.style.clipPath = `polygon(${sliderPosition}% 0%, 100% 0%, 100% 100%, ${sliderPosition}% 100%)`;
    }
    
    function getPercentageFromEvent(e) {
        const rect = beforeAfterSlider.getBoundingClientRect();
        let clientX;
        
        if (e.type.includes('touch')) {
            // Handle touch events
            if (e.touches && e.touches.length > 0) {
                clientX = e.touches[0].clientX;
            } else if (e.changedTouches && e.changedTouches.length > 0) {
                clientX = e.changedTouches[0].clientX;
            } else {
                return 50; // fallback
            }
        } else {
            // Handle mouse events
            clientX = e.clientX;
        }
        
        return ((clientX - rect.left) / rect.width) * 100;
    }
    
    function startDrag(e) {
        isDragging = true;
        e.preventDefault();
        e.stopPropagation();
        
        // Add active class for visual feedback
        beforeAfterSlider.classList.add('dragging');
        
        updateSlider(getPercentageFromEvent(e));
    }
    
    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        e.stopPropagation();
        updateSlider(getPercentageFromEvent(e));
    }
    
    function endDrag() {
        isDragging = false;
        beforeAfterSlider.classList.remove('dragging');
    }
    
    // Mouse events
    sliderHandle.addEventListener('mousedown', startDrag);
    beforeAfterSlider.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    
    // Touch events with proper options
    const touchOptions = { passive: false };
    sliderHandle.addEventListener('touchstart', startDrag, touchOptions);
    beforeAfterSlider.addEventListener('touchstart', startDrag, touchOptions);
    document.addEventListener('touchmove', drag, touchOptions);
    document.addEventListener('touchend', endDrag, touchOptions);
    document.addEventListener('touchcancel', endDrag, touchOptions);
    
    // Initialize slider position
    updateSlider(50);
}

// Initialize event listeners
function initializeEventListeners() {
    // Navigation buttons
    prevBtn.addEventListener('click', () => {
        if (currentImageIndex > 0) {
            currentImageIndex--;
            loadCurrentImage();
            updateNavigationButtons();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentImageIndex < totalImages - 1) {
            currentImageIndex++;
            loadCurrentImage();
            updateNavigationButtons();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentImageIndex > 0) {
            currentImageIndex--;
            loadCurrentImage();
            updateNavigationButtons();
        } else if (e.key === 'ArrowRight' && currentImageIndex < totalImages - 1) {
            currentImageIndex++;
            loadCurrentImage();
            updateNavigationButtons();
        } else if (e.key === 'Escape') {
            closeModalFunction();
        }
    });
    
    // View mode toggle
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            switchViewMode(mode);
        });
    });
    
    // Modal events
    closeModal.addEventListener('click', closeModalFunction);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunction();
        }
    });
    
}

// Switch view mode
function switchViewMode(mode) {
    modeBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
    
    if (mode === 'comparison') {
        comparisonView.classList.add('active');
        gridView.classList.remove('active');
    } else {
        comparisonView.classList.remove('active');
        gridView.classList.add('active');
    }
}

// Update navigation buttons
function updateNavigationButtons() {
    prevBtn.disabled = currentImageIndex === 0;
    nextBtn.disabled = currentImageIndex === totalImages - 1;
}

// Update active thumbnail
function updateActiveThumbnail() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentImageIndex);
    });
}

// Show modal
function showModal(imageSrc) {
    modalImage.src = imageSrc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModalFunction() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Add smooth animations
function addPageAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.gridItem, .comparisonContainer').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Initialize animations when page loads
window.addEventListener('load', addPageAnimations);
