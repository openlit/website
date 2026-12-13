// ESLint flat config (ESLint 9+): Next's Core Web Vitals and TypeScript
// rules (which include jsx-a11y and react-hooks), with Prettier formatting.
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettierRecommended from 'eslint-plugin-prettier/recommended'

const config = [
  {
    ignores: [
      '.next/**',
      '.open-next/**',
      '.contentlayer/**',
      '.wrangler/**',
      'node_modules/**',
      'public/**',
      '.claude/skills/**',
      'next-env.d.ts',
      'cloudflare-env.d.ts',
    ],
  },
  ...nextVitals,
  ...nextTs,
  prettierRecommended,
  {
    rules: {
      'prettier/prettier': 'error',
      'react/react-in-jsx-scope': 'off',
      'jsx-a11y/anchor-is-valid': [
        'error',
        {
          components: ['Link'],
          specialLink: ['hrefLeft', 'hrefRight'],
          aspects: ['invalidHref', 'preferButton'],
        },
      ],
      'react/prop-types': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'react/no-unescaped-entities': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
    },
  },
]

export default config
