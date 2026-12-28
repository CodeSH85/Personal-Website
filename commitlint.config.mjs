const ASCII_PRINTABLE_PATTERN = /^[\x20-\x7E\r\n\t]+$/;

export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'english-only': ({ raw }) => {
          const valid = typeof raw === 'string' && ASCII_PRINTABLE_PATTERN.test(raw);
          return [
            valid,
            'Commit message must be written in English using ASCII characters only (format: "<type>: <subject>")',
          ];
        },
      },
    },
  ],
  rules: {
    'english-only': [2, 'always'],
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'perf',
        'test',
        'build',
        'ci',
        'chore',
        'revert',
      ],
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 100],
  },
};
