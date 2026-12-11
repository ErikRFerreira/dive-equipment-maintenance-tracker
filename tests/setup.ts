// Arrange: render the component.
// Act: interact with it.
// Assert: check the visible result using expect().

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

import '@testing-library/jest-dom/vitest';

afterEach(() => {
  cleanup();
});
