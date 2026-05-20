import config from 'config';

import { getDashboardRoute } from './permalink/entity-handlers/utils';

export type AccountLike = {
  slug?: string;
  publicId?: string;
  isPrivate?: boolean;
  type?: string;
};

export function getPermalinkPath(publicId: string): string {
  return `/permalink/${publicId}`;
}

export function getPermalinkUrl(publicId: string): string {
  return `${config.host.website}${getPermalinkPath(publicId)}`;
}

export function isPrivateAccount(account: AccountLike | null | undefined): boolean {
  return Boolean(account?.isPrivate);
}

/**
 * Returns the path to an account page. Private accounts use permalinks instead of slugs.
 */
export function getAccountPagePath(account: AccountLike | null | undefined, parentAccount?: AccountLike): string {
  if (!account) {
    return '';
  }

  if (isPrivateAccount(account) && account.publicId) {
    return getPermalinkPath(account.publicId);
  }

  if (parentAccount && (account.type === 'EVENT' || account.type === 'PROJECT')) {
    return `/${parentAccount.slug}/${account.type === 'EVENT' ? 'events' : 'projects'}/${account.slug}`;
  }

  return `/${account.slug}`;
}

export function getAccountPageUrl(account: AccountLike | null | undefined, parentAccount?: AccountLike): string {
  const path = getAccountPagePath(account, parentAccount);
  return path ? `${config.host.website}${path}` : '';
}

/**
 * Returns the path to a dashboard section. Private accounts use permalinks (redirects to dashboard).
 */
export function getDashboardPath(
  account: AccountLike | null | undefined,
  section: string | null = null,
  params: Record<string, string | number | null | undefined> = {},
): string {
  if (!account) {
    return '';
  }

  if (isPrivateAccount(account) && account.publicId) {
    return getPermalinkPath(account.publicId);
  }

  return getDashboardRoute(account, section, params);
}

export function getDashboardUrl(
  account: AccountLike | null | undefined,
  section: string | null = null,
  params: Record<string, string | number | null | undefined> = {},
): string {
  const path = getDashboardPath(account, section, params);
  return path ? `${config.host.website}${path}` : '';
}

/**
 * Builds a path for an entity, preferring its permalink when available.
 */
export function getEntityPath(entity: { publicId?: string } | null | undefined, fallbackPath: string): string {
  if (entity?.publicId) {
    return getPermalinkPath(entity.publicId);
  }

  return fallbackPath;
}

/**
 * Builds an absolute URL for an entity, preferring its permalink when available.
 */
export function getEntityUrl(entity: { publicId?: string } | null | undefined, fallbackPath: string): string {
  return `${config.host.website}${getEntityPath(entity, fallbackPath)}`;
}
