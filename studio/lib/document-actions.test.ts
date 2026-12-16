import { describe, expect, it } from 'vitest';
import type { DocumentActionComponent, DocumentActionProps } from 'sanity';
import { lockedDocumentActions, singletonActions } from './document-actions';

// Fake Sanity actions: plain functions tagged with their action name
const fakeAction = (name: string) => {
  const action = (() => ({ label: name })) as unknown as DocumentActionComponent;
  action.action = name as DocumentActionComponent['action'];
  return action;
};
const all = ['publish', 'unpublish', 'delete', 'duplicate', 'discardChanges', 'restore'].map(fakeAction);
const editor = { roles: [{ name: 'editor' }] };
const props = (published: Record<string, unknown>) =>
  ({ id: 'x', type: 'legalDocument', draft: null, published }) as unknown as DocumentActionProps;

describe('singletonActions', () => {
  it('als het een singleton is, dan alleen publiceren, verwerpen en herstellen', () => {
    expect(singletonActions(all).map((a) => a.action)).toEqual(['publish', 'discardChanges', 'restore']);
  });
});

describe('lockedDocumentActions', () => {
  it('als een vergrendeld document door een niet-beheerder wordt bekeken, dan geen verwijderen/depubliceren/dupliceren', () => {
    const shown = lockedDocumentActions(all, editor)
      .map((Action) => Action(props({ vergrendeld: true })))
      .filter(Boolean)
      .map((result) => result!.label);
    expect(shown).toEqual(['publish', 'discardChanges', 'restore']);
  });

  it('als het document niet vergrendeld is, dan blijven alle acties beschikbaar', () => {
    const shown = lockedDocumentActions(all, editor)
      .map((Action) => Action(props({ vergrendeld: false })))
      .filter(Boolean);
    expect(shown).toHaveLength(6);
  });
});
