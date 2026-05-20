import { expect } from 'chai';
import config from 'config';

import {
  getAccountPagePath,
  getAccountPageUrl,
  getDashboardPath,
  getDashboardUrl,
  getEntityPath,
  getEntityUrl,
  getPermalinkUrl,
} from '../../../server/lib/account-urls';

describe('server/lib/account-urls', () => {
  const publicAccount = { slug: 'public-org', publicId: 'acc_abc123', isPrivate: false };
  const privateAccount = { slug: 'secret-org', publicId: 'acc_secret456', isPrivate: true };

  it('returns permalink paths for private accounts', () => {
    expect(getAccountPagePath(privateAccount)).to.eq('/permalink/acc_secret456');
    expect(getAccountPageUrl(privateAccount)).to.eq(`${config.host.website}/permalink/acc_secret456`);
    expect(getDashboardPath(privateAccount, 'platform-subscription')).to.eq('/permalink/acc_secret456');
    expect(getDashboardUrl(privateAccount, 'platform-subscription')).to.eq(
      `${config.host.website}/permalink/acc_secret456`,
    );
  });

  it('returns slug paths for public accounts', () => {
    expect(getAccountPagePath(publicAccount)).to.eq('/public-org');
    expect(getAccountPageUrl(publicAccount)).to.eq(`${config.host.website}/public-org`);
    expect(getDashboardPath(publicAccount, 'overview')).to.eq('/dashboard/public-org/overview');
    expect(getDashboardUrl(publicAccount, 'platform-subscription', { ExpenseId: 42 })).to.eq(
      `${config.host.website}/dashboard/public-org/platform-subscription?ExpenseId=42`,
    );
  });

  it('prefers entity permalinks when available', () => {
    const expense = { publicId: 'exp_123' };
    expect(getEntityPath(expense, '/collective/expenses/1')).to.eq('/permalink/exp_123');
    expect(getEntityUrl(expense, '/collective/expenses/1')).to.eq(getPermalinkUrl('exp_123'));
  });
});
