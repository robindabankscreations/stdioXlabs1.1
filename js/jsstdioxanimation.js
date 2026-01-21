// StdioX Labs Text Animation Script
// Add this script to your HTML file before the closing </body> tag

(function() {
  'use strict';
  
  // Wait for DOM to be fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimation);
  } else {
    initAnimation();
  }
  
  function initAnimation() {
    // Find the h1 element that contains the animated cursor
    const h1Element = document.querySelector('h1[style*="font-family:var(--font-orbitron)"]');
    
    if (!h1Element) {
      console.warn('Target h1 element not found');
      return;
    }
    
    // The text to animate
    const text = 'StdioX Labs';
    
    // Clear the existing content (the cursor span)
    h1Element.innerHTML = '';
    
    // Create spans for each letter
    text.split('').forEach((letter, index) => {
      const span = document.createElement('span');
      span.textContent = letter === ' ' ? '\u00A0' : letter;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(40px)';
      span.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      
      // Style the 'X' differently
      if (letter === 'X') {
        span.style.color = 'rgb(156, 163, 175)'; // text-gray-400
      }
      
      h1Element.appendChild(span);
    });
    
    // Get all the letter spans
    const letterSpans = h1Element.querySelectorAll('span');
    
    // Remove initial opacity and transform classes from h1
    h1Element.classList.remove('opacity-0', 'translate-y-10');
    h1Element.style.opacity = '1';
    h1Element.style.transform = 'translateY(0)';
    
    // Animate letters one by one
    let currentIndex = 0;
    const animationInterval = setInterval(() => {
      if (currentIndex < letterSpans.length) {
        letterSpans[currentIndex].style.opacity = '1';
        letterSpans[currentIndex].style.transform = 'translateY(0)';
        currentIndex++;
      } else {
        clearInterval(animationInterval);
        animateOtherElements();
      }
    }, 100); // 100ms delay between each letter
  }
  
  function animateOtherElements() {
    // Animate the horizontal line
    const line = document.querySelector('.w-32.md\\:w-48.h-px.bg-white');
    if (line) {
      line.classList.remove('opacity-0', 'scale-x-0');
      line.style.opacity = '1';
      line.style.transform = 'scaleX(1)';
    }
    
    // Animate the description text
    const description = document.querySelector('p[style*="font-family:var(--font-orbitron)"]');
    if (description) {
      description.classList.remove('opacity-0', 'translate-y-10');
      description.style.opacity = '1';
      description.style.transform = 'translateY(0)';
    }
  }
})();