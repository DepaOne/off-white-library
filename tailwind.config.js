/**
 * Tailwind configuration
 * Teaching notes:
 * - content: globs purge unused styles in production.
 * - theme.extend: place design tokens you add (colors, spacing scales, etc.).
 * - Keep config minimal early; only abstract once duplication appears.
 */
export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}'
    ],
    theme: {
        extend: {
            colors: {
                // Optional semantic mapping – lets you use class names like bg-offwhite-alabaster
                offwhite: {
                    alabaster: '#FAFAF7',
                    ivory: '#FFFFF0',
                    bone: '#E9E4D8',
                    eggshell: '#F2F0E4',
                    linen: '#F3EFE9',
                    pearl: '#F8F7F3',
                    cream: '#FFF9E6',
                    parchment: '#F1E9D2',
                    oyster: '#EDEBE6',
                    antique: '#FAEBD7'
                }
            }
        }
    },
    plugins: []
}
