import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SwarmGraph from './SwarmGraph';

vi.mock('react-use-websocket', () => ({
  default: () => ({
    lastJsonMessage: null,
    sendMessage: vi.fn(),
  }),
}));

describe('SwarmGraph', () => {
  it('renders without crashing', () => {
    render(<SwarmGraph />);
    expect(screen.getByTestId('rf__wrapper')).toBeInTheDocument();
  });
});
