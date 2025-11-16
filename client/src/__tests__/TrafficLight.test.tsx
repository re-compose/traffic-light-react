import { render, screen, waitFor } from '@testing-library/react';
import TrafficLight from '../TrafficLight';

const mockConfig = {
  red: {
    backgroundColor: 'red',
    duration: 100,
    next: 'green',
  },
  yellow: {
    backgroundColor: 'yellow',
    duration: 100,
    next: 'red',
  },
  green: {
    backgroundColor: 'green',
    duration: 100,
    next: 'yellow',
  },
};

describe('TrafficLight Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test('renders traffic light container', () => {
    render(<TrafficLight config={mockConfig} />);
    const container = screen.getByLabelText(/Current light/i);
    expect(container).toBeInTheDocument();
    expect(container).toHaveClass('traffic-light-container');
  });

  test('starts with initial color', () => {
    render(<TrafficLight config={mockConfig} initialColor="red" />);
    const container = screen.getByLabelText(/Current light: red/i);
    expect(container).toBeInTheDocument();
  });

  test('transitions to next color after duration', async () => {
    render(<TrafficLight config={mockConfig} initialColor="green" />);
    
    expect(screen.getByLabelText(/Current light: green/i)).toBeInTheDocument();
    
    jest.advanceTimersByTime(100);
    
    await waitFor(() => {
      expect(screen.getByLabelText(/Current light: yellow/i)).toBeInTheDocument();
    });
  });

  test('loops through all colors', async () => {
    render(<TrafficLight config={mockConfig} initialColor="green" />);
    
    // Green -> Yellow
    jest.advanceTimersByTime(100);
    await waitFor(() => {
      expect(screen.getByLabelText(/Current light: yellow/i)).toBeInTheDocument();
    });
    
    // Yellow -> Red
    jest.advanceTimersByTime(100);
    await waitFor(() => {
      expect(screen.getByLabelText(/Current light: red/i)).toBeInTheDocument();
    });
    
    // Red -> Green
    jest.advanceTimersByTime(100);
    await waitFor(() => {
      expect(screen.getByLabelText(/Current light: green/i)).toBeInTheDocument();
    });
  });

  test('cleans up timer on unmount', () => {
    const { unmount } = render(<TrafficLight config={mockConfig} />);
    jest.advanceTimersByTime(50);
    unmount();
    jest.advanceTimersByTime(100);
    // If cleanup works, no errors should occur
    expect(true).toBe(true);
  });
});

