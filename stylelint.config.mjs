export default {
  defaultSeverity: 'warning',
  extends: [
    'stylelint-config-standard-scss', // 'stylelint-config-standard'기반의 올바른 스타일 코드와 오류 방지를 위한 권장 규칙 / SCSS 문법으로 확장된 규칙
    'stylelint-config-recommended-scss', // SCSS 문법 규칙
    'stylelint-config-recess-order', // RECESS 스타일 가이드를 따르는 속성 정렬 규칙
    'stylelint-config-css-modules', // CSS Modules의 고유한 문법 규칙을 인식하고, Stylelint가 이를 문법 오류로 잘못 판단하지 않도록 도와줌
    'stylelint-config-prettier-scss', // Prettier와 Stylelint의 충돌 방지를 위한 설정.
  ],
  plugins: ['stylelint-scss', 'stylelint-no-unsupported-browser-features'],
  rules: {
    // 임시 주석된 rules
    // 'color-no-hex': true, // ai코딩으로 생성된 hex값

    'alpha-value-notation': 'number', // rgba()나 hsla()의 투명도 값을 숫자(0~1)로만 표기하도록 강제
    'color-function-notation': 'modern', // 색상 함수(rgb, hsl 등)의 표기법을 현대적인 방식으로 강제
    'selector-class-pattern': '^([a-z][a-z0-9]*)(-[a-z0-9]+)*$', // 클래스명의 네이밍 패턴을 kebab-case로 강제
    'font-family-name-quotes': 'always-unless-keyword', // 폰트 패밀리 이름에 항상 따옴표를 사용하도록 강제 (키워드인 경우 제외)
    // 'no-descending-specificity': false, // css 선택자 depth에 따른 선택자 순서를 내림차순으로 정렬 / css 작성에 어려움이 있어 비활성화
    'plugin/no-unsupported-browser-features': [
      true,
      {
        severity: 'warning', // 규칙 위반시 경고로 표시(에러로 표시하려면 error)
        ignorePartialSupport: true, // 기능의 부분적인 지원을 ignore
        ignore: [
          // scss 문법 규칙에 의해 비활성화
          'css-nesting', // scss의 nesting 문법
          'css-when-else', // scss의 @if, @else 문법
          'css-resize', // resize

          // 브라우저 호환성 문제로 비활성화
          'css-scrollbar', // 'scrollbar-width': 비표준인지 safari는 지원하지 않음, 해당 속성을 사용시 스크롤스타일이 브라우저마다 다르다는걸 인지하고 스타일링하기에 ignore했음
          'css3-cursors', // 'cursors': 사파리에서 미지원
        ],
      },
    ],
  },
};
