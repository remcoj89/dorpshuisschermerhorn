import { describe, expect, it } from 'vitest';
import { isAdministrator, isLockedFor } from './permissions';

const user = (...roles: string[]) => ({ roles: roles.map((name) => ({ name })) });

describe('isAdministrator', () => {
  it('als de gebruiker de rol administrator heeft, dan true', () => {
    expect(isAdministrator(user('administrator'))).toBe(true);
  });

  it('als de gebruiker alleen editor is, dan false', () => {
    expect(isAdministrator(user('editor'))).toBe(false);
  });

  it('als er geen gebruiker is, dan false', () => {
    expect(isAdministrator(null)).toBe(false);
  });
});

describe('isLockedFor', () => {
  it('als het document vergrendeld is en de gebruiker geen beheerder is, dan alleen-lezen', () => {
    expect(isLockedFor(user('editor'), { vergrendeld: true })).toBe(true);
  });

  it('als het document vergrendeld is en de gebruiker beheerder is, dan bewerkbaar', () => {
    expect(isLockedFor(user('administrator'), { vergrendeld: true })).toBe(false);
  });

  it('als het document niet vergrendeld is, dan bewerkbaar voor iedereen', () => {
    expect(isLockedFor(user('editor'), { vergrendeld: false })).toBe(false);
    expect(isLockedFor(user('editor'), undefined)).toBe(false);
  });
});
