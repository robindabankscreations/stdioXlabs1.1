
(function() {
  'use strict';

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
    
    // The text structure exactly as shown in the image
    const textStructure = [
      { text: 'S', class: '' },
      { text: 't', class: '' },
      { text: 'd', class: '' },
      { text: 'i', class: '' },
      { text: 'o', class: '' },
      { text: 'X', class: 'text-gray-400' },
      { text: ' ', class: '' },
      { text: 'L', class: '' },
      { text: 'a', class: '' },
      { text: 'b', class: '' },
      { text: 's', class: '' },
      { text: '', class: 'animate-pulse' }
    ];
    
    // Remove initial opacity and transform classes from h1
    h1Element.classList.remove('opacity-0', 'translate-y-10');
    h1Element.style.opacity = '1';
    h1Element.style.transform = 'translateY(0)';
    
    // Animation state
    let currentIndex = 0;
    let isTyping = true;
    let isPaused = false;
    
    // Start the continuous animation loop
    startContinuousAnimation();
    
    function startContinuousAnimation() {
      const typingSpeed = 150; // Speed for typing (ms per letter)
      const deletingSpeed = 100; // Speed for deleting (ms per letter)
      const pauseAfterTyping = 2000; // Pause after full text appears
      const pauseAfterDeleting = 500; // Pause after full text is deleted
      
      function renderText() {
        h1Element.innerHTML = '';
        
        // Render visible letters
        for (let i = 0; i < currentIndex; i++) {
          const span = document.createElement('span');
          const item = textStructure[i];
          
          span.className = item.class;
          span.textContent = item.text === ' ' ? '\u00A0' : item.text;
          
          h1Element.appendChild(span);
        }
        
        // Add blinking cursor at the end (using the last character logic)
        if (currentIndex < textStructure.length) {
          const cursorSpan = document.createElement('span');
          cursorSpan.className = 'animate-pulse';
          cursorSpan.textContent = '|';
          h1Element.appendChild(cursorSpan);
        } else {
          // When fully typed, show the closing parenthesis with pulse animation
          const lastSpan = document.createElement('span');
          lastSpan.className = 'animate-pulse';
          lastSpan.textContent = '|';
          h1Element.appendChild(lastSpan);
        }
      }
      
      function animateText() {
        if (isPaused) return;
        
        if (isTyping) {
          // Typing phase
          if (currentIndex < textStructure.length) {
            currentIndex++;
            renderText();
            setTimeout(animateText, typingSpeed);
          } else {
            // Finished typing, pause then start deleting
            isPaused = true;
            animateOtherElements(); // Show other elements
            setTimeout(() => {
              isPaused = false;
              isTyping = false;
              animateText();
            }, pauseAfterTyping);
          }
        } else {
          // Deleting phase
          if (currentIndex > 0) {
            currentIndex--;
            renderText();
            setTimeout(animateText, deletingSpeed);
          } else {
            // Finished deleting, pause then start typing again
            isPaused = true;
            hideOtherElements(); // Hide other elements
            setTimeout(() => {
              isPaused = false;
              isTyping = true;
              animateText();
            }, pauseAfterDeleting);
          }
        }
      }
      
      // Start the animation
      renderText();
      animateText();
    }
  }
  
  function animateOtherElements() {
    // Animate the horizontal line
    const line = document.querySelector('.w-32.md\\:w-48.h-px.bg-white');
    if (line) {
      line.classList.remove('opacity-0', 'scale-x-0');
      line.style.opacity = '1';
      line.style.transform = 'scaleX(1)';
      line.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }
    
    // Animate the description text
    const description = document.querySelector('p[style*="font-family:var(--font-orbitron)"]');
    if (description) {
      description.classList.remove('opacity-0', 'translate-y-10');
      description.style.opacity = '1';
      description.style.transform = 'translateY(0)';
      description.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }
  }
  
  function hideOtherElements() {
    // Hide the horizontal line
    const line = document.querySelector('.w-32.md\\:w-48.h-px.bg-white');
    if (line) {
      line.style.opacity = '0';
      line.style.transform = 'scaleX(0)';
    }
    
    // Hide the description text
    const description = document.querySelector('p[style*="font-family:var(--font-orbitron)"]');
    if (description) {
      description.style.opacity = '0';
      description.style.transform = 'translateY(10px)';
    }
  }
})();