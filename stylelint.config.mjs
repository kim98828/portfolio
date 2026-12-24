// CSS 린트 규칙 — 로컬(npm run lint:css · npm run verify)과 CI(lint.yml)가 같은 파일을 쓴다.
export default {
  extends: 'stylelint-config-standard',
  rules: {
    'no-descending-specificity': null,
    'selector-class-pattern': null,
    'custom-property-pattern': null,
    'alpha-value-notation': null,
    'color-function-notation': null,
    'color-function-alias-notation': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'declaration-block-no-duplicate-properties': null,
    'declaration-block-single-line-max-declarations': null,
    'keyframes-name-pattern': null,
    'value-keyword-case': null,
    'property-no-vendor-prefix': null,
    'property-no-deprecated': null,
    'media-feature-range-notation': null,
    'rule-empty-line-before': null,
    'at-rule-empty-line-before': null,
    'function-no-unknown': [true, { ignoreFunctions: ['color-mix', 'env'] }],
    'media-feature-name-no-unknown': [true, { ignoreMediaFeatureNames: ['prefers-reduced-motion'] }],
  },
};
