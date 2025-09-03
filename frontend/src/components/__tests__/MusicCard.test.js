import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MusicCard from '../MusicCard';

// Mock window.open
const mockOpen = jest.fn();
Object.defineProperty(window, 'open', {
  value: mockOpen,
});

const mockMusic = {
  id: 1,
  title: 'Test Music',
  youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  views: 1500000,
  position: 1,
};

describe('MusicCard', () => {
  beforeEach(() => {
    mockOpen.mockClear();
  });

  test('renders music information correctly', () => {
    render(<MusicCard music={mockMusic} rank={1} isTop5={true} />);
    
    expect(screen.getByText('Test Music')).toBeInTheDocument();
    expect(screen.getByText('1.5M visualizações')).toBeInTheDocument();
    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument(); // rank badge
  });

  test('opens YouTube when play button is clicked', () => {
    render(<MusicCard music={mockMusic} />);
    
    const playButton = screen.getByText('Assistir no YouTube');
    fireEvent.click(playButton);
    
    expect(mockOpen).toHaveBeenCalledWith(mockMusic.youtube_url, '_blank');
  });

  test('displays rank badge for top 5 music', () => {
    render(<MusicCard music={mockMusic} rank={1} isTop5={true} />);
    
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  test('does not display rank badge for non-top 5 music', () => {
    render(<MusicCard music={mockMusic} isTop5={false} />);
    
    expect(screen.queryByText('1')).not.toBeInTheDocument();
  });

  test('formats views correctly', () => {
    const musicWithKViews = { ...mockMusic, views: 1500 };
    const { rerender } = render(<MusicCard music={musicWithKViews} />);
    
    expect(screen.getByText('1.5K visualizações')).toBeInTheDocument();
    
    const musicWithMViews = { ...mockMusic, views: 1500000 };
    rerender(<MusicCard music={musicWithMViews} />);
    
    expect(screen.getByText('1.5M visualizações')).toBeInTheDocument();
  });

  test('handles invalid YouTube URL gracefully', () => {
    const musicWithInvalidUrl = { ...mockMusic, youtube_url: 'invalid-url' };
    render(<MusicCard music={musicWithInvalidUrl} />);
    
    const playButton = screen.getByText('Assistir no YouTube');
    fireEvent.click(playButton);
    
    expect(mockOpen).toHaveBeenCalledWith('invalid-url', '_blank');
  });
}); 