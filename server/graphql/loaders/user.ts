import { DataLoaderAI } from 'dataloader-ai';
import { QueryTypes } from 'sequelize';

import models, { sequelize } from '../../models';
import User from '../../models/User';

import { sortResultsSimple } from './helpers';

export const generateUserByCollectiveIdLoader = () => {
  return new DataLoaderAI(async (collectiveIds: readonly number[]) => {
    const users = await models.User.findAll({ where: { CollectiveId: collectiveIds as number[] } });
    return sortResultsSimple(collectiveIds as number[], users, user => user.CollectiveId);
  }, { name: 'user-by-collective-id' });
};

export const generateUserHasTwoFactorAuthEnabled = () =>
  new DataLoaderAI(async (userIds: readonly number[]) => {
    const results: { UserId: number; hasTwoFactorAuthEnabled: boolean }[] = await sequelize.query(
      `
    SELECT u.id "UserId", (count(utfm.id) > 0) "hasTwoFactorAuthEnabled"
    FROM "Users" u
    LEFT JOIN "UserTwoFactorMethods" utfm ON u.id = utfm."UserId" AND utfm."deletedAt" IS NULL
    WHERE u.id IN (:userIds)
    GROUP BY u.id
  `,
      {
        type: QueryTypes.SELECT,
        replacements: {
          userIds,
        },
      },
    );

    return sortResultsSimple(userIds, results, result => result.UserId).map(result => result.hasTwoFactorAuthEnabled);
  });
