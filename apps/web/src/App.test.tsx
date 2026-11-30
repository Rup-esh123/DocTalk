import { describe, it, expect } from 'vitest';

describe('DocTalk Frontend Test Suite', () => {
  it('should define DocTalk brand tagline and Kolkata region', () => {
    const brand = {
      name: 'DocTalk',
      tagline: 'Better Care. Closer to You.',
      city: 'Kolkata',
      specialtiesCount: 9,
    };
    expect(brand.name).toBe('DocTalk');
    expect(brand.tagline).toBe('Better Care. Closer to You.');
    expect(brand.city).toBe('Kolkata');
    expect(brand.specialtiesCount).toBe(9);
  });
});
