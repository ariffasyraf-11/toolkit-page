import { describe, expect, it } from 'vitest';
import { generatePassword, generateUuids } from '../../src/lib/generators';
describe('generators',()=>{
  it('honors length and selected groups',()=>{
    const value=generatePassword(32,['upper','lower','digits','symbols']);
    expect(value).toHaveLength(32);
    expect(value).toMatch(/[A-Z]/);expect(value).toMatch(/[a-z]/);expect(value).toMatch(/[0-9]/);expect(value).toMatch(/[^A-Za-z0-9]/);
    expect(generatePassword(8,['digits'])).toMatch(/^\d{8}$/);
    expect(()=>generatePassword(7,['digits'])).toThrow();
    expect(()=>generatePassword(20,[])).toThrow();
  });
  it('generates version 4 UUIDs',()=>{
    const values=generateUuids(5);
    expect(new Set(values).size).toBe(5);
    values.forEach(value=>expect(value).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/));
    expect(()=>generateUuids(101)).toThrow();
  });
});
