import { useEffect, useReducer, useRef } from 'react';

type ScrollDirection = 'up' | 'down';

interface State {
  direction: ScrollDirection;
  scrollY: number;
}

interface Action {
  direction: ScrollDirection;
  scrollY: number;
}

const reducer = (state: State, action: Action): State => {
  if (
    state.direction === action.direction &&
    state.scrollY === action.scrollY
  ) {
    return state;
  }
  return {
    direction: action.direction,
    scrollY: action.scrollY,
  };
};

export const useScrollDirection = (threshold = 0) => {
  const [state, dispatch] = useReducer(reducer, {
    direction: 'up',
    scrollY: 0,
  });

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateScrollDirection = () => {
      const scrollY = window.scrollY;

      const direction: ScrollDirection =
        scrollY > lastScrollY.current ? 'down' : 'up';

      if (Math.abs(scrollY - lastScrollY.current) > threshold) {
        dispatch({
          direction,
          scrollY,
        });
        lastScrollY.current = scrollY > 0 ? scrollY : 0;
      }

      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateScrollDirection);
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [threshold]);

  return {
    scrollDirection: state.direction,
    isScrollingUp: state.direction === 'up',
    isScrollingDown: state.direction === 'down',
    scrollY: state.scrollY,
  };
};
