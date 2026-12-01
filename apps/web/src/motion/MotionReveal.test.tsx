import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MotionReveal } from './MotionReveal';

describe('MotionReveal', () => {
  it('keeps content accessible and present', () => {
    render(<MotionReveal triggerOnScroll={false}><p>Reveal content</p></MotionReveal>);
    expect(screen.getByText('Reveal content')).toBeInTheDocument();
  });

  it('renders with custom attributes and children', () => {
    render(<MotionReveal data-testid="reveal-box" preset="fade"><span>Visible</span></MotionReveal>);
    expect(screen.getByTestId('reveal-box')).toContainElement(screen.getByText('Visible'));
  });
});
