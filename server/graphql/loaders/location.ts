import { DataLoaderAI } from 'dataloader-ai';

import models, { Location } from '../../models';

import { sortResultsSimple } from './helpers';

export default {
  /**
   * Returns the location for this collective ID
   */
  byCollectiveId: (): DataLoader<number, Location> => {
    return new DataLoaderAI(async (collectiveIds: readonly number[]) => {
      const locations = await models.Location.findAll({ where: { CollectiveId: collectiveIds } });

      return sortResultsSimple(collectiveIds, locations, result => result.dataValues['CollectiveId']);
    }, { name: 'location-by-collective-id' });
  },
};
