/**
 * Cursor utility functions for managing custom cursor behavior
 */

export const CURSOR_IMAGES = {
  default: '/generated_images/cursor.png',
  hover: '/generated_images/hover-cursor.png',
} as const;

export type CursorType = keyof typeof CURSOR_IMAGES;

/**
 * Preload cursor images to prevent flickering
 */
export const preloadCursors = (): void => {
  Object.values(CURSOR_IMAGES).forEach((src) => {
    const img = new Image();
    img.src = src;
  });
};

/**
 * Apply cursor class to an element
 */
export const applyCursorClass = (element: HTMLElement, cursorType: CursorType = 'hover'): void => {
  element.classList.add('custom-cursor');
  if (cursorType === 'hover') {
    element.classList.add('cursor-hover');
  } else {
    element.classList.add('cursor-default');
  }
};

/**
 * Remove cursor class from an element
 */
export const removeCursorClass = (element: HTMLElement): void => {
  element.classList.remove('custom-cursor', 'cursor-hover', 'cursor-default');
};

/**
 * Check if an element should have hover cursor
 */
export const shouldHaveHoverCursor = (element: HTMLElement): boolean => {
  // Check for common clickable element types
  const clickableTags = ['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'];
  const clickableRoles = ['button', 'tab', 'menuitem', 'option', 'link'];
  const clickableClasses = ['clickable', 'cursor-pointer', 'hover-elevate', 'active-elevate'];
  
  // Check tag name
  if (clickableTags.includes(element.tagName)) {
    return true;
  }
  
  // Check role attribute
  const role = element.getAttribute('role');
  if (role && clickableRoles.includes(role)) {
    return true;
  }
  
  // Check classes
  if (clickableClasses.some(cls => element.classList.contains(cls))) {
    return true;
  }
  
  // Check for event handlers
  if (element.onclick || element.onmousedown || element.onmouseup) {
    return true;
  }
  
  // Check for tabindex (interactive elements)
  const tabIndex = element.getAttribute('tabindex');
  if (tabIndex && tabIndex !== '-1') {
    return true;
  }
  
  // Check for data-testid patterns
  const testId = element.getAttribute('data-testid');
  if (testId && (testId.includes('button') || testId.includes('link') || testId.includes('click'))) {
    return true;
  }
  
  return false;
};

/**
 * Initialize cursor behavior for the entire document
 */
export const initializeCursors = (): void => {
  // Preload cursor images
  preloadCursors();
  
  // Add cursor classes to existing elements
  const allElements = document.querySelectorAll('*');
  allElements.forEach((element) => {
    if (element instanceof HTMLElement && shouldHaveHoverCursor(element)) {
      applyCursorClass(element, 'hover');
    }
  });
  
  // Set up mutation observer to handle dynamically added elements
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          if (shouldHaveHoverCursor(node)) {
            applyCursorClass(node, 'hover');
          }
          
          // Check child elements
          const childElements = node.querySelectorAll('*');
          childElements.forEach((child) => {
            if (child instanceof HTMLElement && shouldHaveHoverCursor(child)) {
              applyCursorClass(child, 'hover');
            }
          });
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
};

/**
 * Handle touch devices gracefully
 */
export const isTouchDevice = (): boolean => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

/**
 * Initialize cursor behavior with touch device support
 */
export const initializeCursorsWithTouchSupport = (): void => {
  if (!isTouchDevice()) {
    initializeCursors();
  }
  // On touch devices, we don't need custom cursors
};
