/**
 * document.startViewTransition 타입 정의
 */
export declare global {
  interface Document {
    startViewTransition(callback?: () => void): void;
  }
}

/**
 * CSSProperties에 CSS Variable 타입 정의
 */
export declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number;
  }
}
