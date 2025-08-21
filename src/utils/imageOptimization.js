// Image optimization utilities for Squoosh-optimized images

/**
 * Gets optimized image path (assumes images are optimized with Squoosh)
 * @param {string} localPath - Local image path (e.g., '/images/project.png')
 * @param {number} width - Optional width parameter for responsive images
 * @returns {string} Optimized image path
 */
export const getOptimizedImageUrl = (localPath, width = null) => {
    if (!localPath) return '';

    // For now, return the original path
    // After Squoosh optimization, you can replace the original files
    return localPath;
};

/**
 * Gets responsive image URLs for different screen sizes
 * @param {string} localPath - Local image path
 * @returns {object} Object with different size URLs
 */
export const getResponsiveImageUrls = (localPath) => {
    return {
        small: localPath,
        medium: localPath,
        large: localPath,
        original: localPath
    };
};

/**
 * Checks if image is optimized (WebP format)
 * @param {string} url - URL to check
 * @returns {boolean}
 */
export const isOptimizedImage = (url) => {
    return url && (url.includes('.webp') || url.includes('.avif'));
}; 