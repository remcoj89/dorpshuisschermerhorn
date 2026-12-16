// Minimal shape of Sanity's CurrentUser that we rely on
interface UserWithRoles {
  roles: { name: string }[];
}

export function isAdministrator(user: UserWithRoles | null | undefined): boolean {
  return Boolean(user?.roles.some((role) => role.name === 'administrator'));
}

// A locked document (e.g. the Statuten) can only be changed by an administrator
export function isLockedFor(
  user: UserWithRoles | null | undefined,
  document: { vergrendeld?: boolean } | undefined
): boolean {
  return Boolean(document?.vergrendeld) && !isAdministrator(user);
}
