// Select all image containers
const containers = document.querySelectorAll('.image-container');

containers.forEach(container => {
  
  // When mouse enters the container
  container.addEventListener('mouseenter', () => {
    // 1. Get the custom text from the data attribute
    const overlayText = container.getAttribute('data-text');
    
    // 2. Create a new div element for the overlay
    const overlay = document.createElement('div');
    overlay.classList.add('text-overlay');
    overlay.textContent = overlayText;
    
    // 3. Append the overlay to the hovered container
    container.appendChild(overlay);
  });

  // When mouse leaves the container
  container.addEventListener('mouseleave', () => {
    // Find the overlay inside this specific container and remove it
    const overlay = container.querySelector('.text-overlay');
    if (overlay) {
      overlay.remove();
    }
  });
});
