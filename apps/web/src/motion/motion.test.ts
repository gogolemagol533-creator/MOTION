import { describe, expect, it } from 'vitest';
import { motionPresetFrom, motionReduced, motionTokens } from './motionPresets';

describe('motion presets', () => {
  it('exposes consistent duration tokens', () => {
    expect(motionTokens.duration.fast).toBeGreaterThan(0);
    expect(motionTokens.duration.cinematic).toBeGreaterThan(motionTokens.duration.standard);
  });

  it('provides safe reveal variants', () => {
    expect(motionPresetFrom('fade').opacity).toBe(0);
    expect(motionPresetFrom('rise').y).toBe(28);
    expect(motionPresetFrom('scale').scale).toBe(0.96);
    expect(motionPresetFrom('slide').x).toBe(24);
  });

  it('disables timing values when reduced motion is requested', () => {
    expect(motionReduced(true)).toEqual({ duration: 0, delay: 0, stagger: 0 });
    expect(motionReduced(false).duration).toBe(motionTokens.duration.standard);
  });
});
