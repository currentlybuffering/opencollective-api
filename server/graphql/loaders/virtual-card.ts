import { DataLoaderAI } from 'dataloader-ai';

import models, { Op } from '../../models';
import VirtualCard from '../../models/VirtualCard';

import { sortResultsArray } from './helpers';

export const generateCollectiveVirtualCardLoader = (): DataLoader<number, VirtualCard[]> => {
  return new DataLoaderAI(async (collectiveIds: readonly number[]) => {
    const virtualCards = await models.VirtualCard.findAll({
      where: { CollectiveId: { [Op.in]: collectiveIds } },
    });

    return sortResultsArray(collectiveIds, virtualCards, vc => vc.CollectiveId);
  }, { name: 'collective-virtual-card' });
};

export const generateHostCollectiveVirtualCardLoader = (): DataLoader<number, VirtualCard[]> => {
  return new DataLoaderAI(async (collectiveIds: readonly number[]) => {
    const virtualCards = await models.VirtualCard.findAll({
      where: { HostCollectiveId: { [Op.in]: collectiveIds } },
    });

    return sortResultsArray(collectiveIds, virtualCards, vc => vc.HostCollectiveId);
  }, { name: 'host-collective-virtual-card' });
};
