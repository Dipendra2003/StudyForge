import DOMPurify from "isomorphic-dompurify";

/**
 * Sanitizes HTML content to prevent XSS attacks
 * Validates: Requirements 2.3, 2.4
 * 
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(html: string): string {
  // Configure DOMPurify to allow only safe tags and attributes
  const config = {
    ALLOWED_TAGS: ['b', 'i', 'strong', 'em', 'code', 'pre', 'a', 'br'],
    ALLOWED_ATTR: ['href'],
    ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'link', 'base'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur', 'onchange', 'onsubmit'],
  };

  return DOMPurify.sanitize(html, config);
}

/**
 * Sanitizes CSS content to prevent CSS injection attacks
 * Validates: Requirements 2.3, 2.4
 * 
 * @param css - The CSS string to sanitize
 * @returns Sanitized CSS string safe for use
 */
export function sanitizeCss(css: string): string {
  // Remove potentially dangerous CSS constructs
  let sanitized = css;

  // Remove javascript: and data: URLs
  sanitized = sanitized.replace(/javascript\s*:/gi, '');
  sanitized = sanitized.replace(/data\s*:/gi, '');
  
  // Remove expressions (IE-specific)
  sanitized = sanitized.replace(/expression\s*\(/gi, '');
  
  // Remove import statements
  sanitized = sanitized.replace(/@import/gi, '');
  
  // Remove behavior property (IE-specific)
  sanitized = sanitized.replace(/behavior\s*:/gi, '');
  
  // Remove -moz-binding (Firefox-specific)
  sanitized = sanitized.replace(/-moz-binding\s*:/gi, '');
  
  // Remove any remaining event handlers
  sanitized = sanitized.replace(/on\w+\s*=/gi, '');

  return sanitized;
}

/**
 * Sanitizes SVG content to prevent XSS attacks through SVG
 * Validates: Requirements 2.3, 2.4
 * 
 * @param svg - The SVG string to sanitize
 * @returns Sanitized SVG string safe for rendering
 */
export function sanitizeSvg(svg: string): string {
  // Configure DOMPurify specifically for SVG content
  const config = {
    USE_PROFILES: { svg: true, svgFilters: true },
    ALLOWED_TAGS: [
      'svg', 'circle', 'ellipse', 'line', 'path', 'polygon', 'polyline', 'rect',
      'g', 'defs', 'clipPath', 'linearGradient', 'radialGradient', 'stop',
      'text', 'tspan', 'use'
    ],
    ALLOWED_ATTR: [
      'xmlns', 'viewBox', 'width', 'height', 'x', 'y', 'cx', 'cy', 'r', 'rx', 'ry',
      'd', 'fill', 'stroke', 'stroke-width', 'transform', 'points',
      'x1', 'y1', 'x2', 'y2', 'offset', 'stop-color', 'stop-opacity',
      'fill-opacity', 'stroke-opacity', 'id', 'class'
    ],
    FORBID_TAGS: ['script', 'style', 'foreignObject', 'iframe', 'object', 'embed', 'link', 'base', 'animation', 'animate'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur', 'onchange', 'onsubmit', 'href'],
    ALLOW_DATA_ATTR: false,
    ALLOW_UNKNOWN_PROTOCOLS: false,
  };

  return DOMPurify.sanitize(svg, config);
}
