import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SwarmGraph from './SwarmGraph';

describe('SwarmGraph', () => {
  it('renders without crashing', () => {
    render(<SwarmGraph />);
    // Check if the React Flow canvas is rendered (xyflow adds a specific class or we can just check if it doesn't throw)
    expect(screen.getByTestId('rf__wrapper')).toBeInTheDocument();
  });
});
