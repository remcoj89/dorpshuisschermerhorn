import type { DocumentActionComponent } from 'sanity';
import { isLockedFor } from './permissions';

type UserWithRoles = Parameters<typeof isLockedFor>[0];

// Singletons (Homepage, Instellingen, …) may never be deleted, duplicated or unpublished
const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore']);

export function singletonActions(actions: DocumentActionComponent[]): DocumentActionComponent[] {
  return actions.filter((Action) => Action.action && SINGLETON_ACTIONS.has(Action.action));
}

// Actions that would remove a locked document from the site
const LOCKABLE_ACTIONS = new Set(['delete', 'unpublish', 'duplicate']);

export function lockedDocumentActions(
  actions: DocumentActionComponent[],
  user: UserWithRoles
): DocumentActionComponent[] {
  return actions.map((Action) => {
    if (!Action.action || !LOCKABLE_ACTIONS.has(Action.action)) return Action;

    const Guarded: DocumentActionComponent = (props) => {
      // Always call the original action: it uses hooks, so it must run on every render
      const result = Action(props);
      const document = (props.draft ?? props.published) as { vergrendeld?: boolean } | null;
      return isLockedFor(user, document ?? undefined) ? null : result;
    };
    Guarded.action = Action.action;
    return Guarded;
  });
}
