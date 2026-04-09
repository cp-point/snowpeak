import * as React from 'react';
import {
  INITIAL_VIEWPORTS,
  MINIMAL_VIEWPORTS,
} from '@storybook/addon-viewport';
import { themes } from '@storybook/theming';

import { RootProvider } from '../src/layouts/rootLayout';

import type { Preview } from '@storybook/react';

import '../src/styles/global/index.scss';

const preview: Preview = {
  parameters: {
    layout: 'fullCentered', // padded(default), centered, fullscreen, fullCentered(커스텀한 레이아웃)
    docs: {
      theme: themes.light,
    },
    options: {
      storySort: {
        // order: ['Intro', 'Pages', ['Home', 'Login', 'Admin'], 'Components', '*'], // 각 카레고리의 순서 설정
      },
    },
    viewport: {
      viewports: {
        ...MINIMAL_VIEWPORTS,
        ...INITIAL_VIEWPORTS,
      },
    },
  },
  // decorators: [withRouter, Story => Story()],
  decorators: [
    (Story, { parameters }) => {
      const isFullCenteredLayout = parameters.layout === 'fullCentered';
      const content = isFullCenteredLayout ? (
        <div
          className="is-full-centered"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            padding: '30px 20px',
          }}
        >
          <Story />
        </div>
      ) : (
        <Story />
      );

      return <RootProvider>{content}</RootProvider>;
    },
  ],
};

export default preview;
