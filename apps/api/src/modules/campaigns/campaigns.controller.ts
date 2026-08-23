import { Request, Response, NextFunction } from 'express';
import { campaignsService } from './campaigns.service.js';
import { createCampaignSchema, updateCampaignSchema, campaignFilterSchema } from '@yadec/shared';

export class CampaignsController {
  async getCampaignsList(req: Request, res: Response, next: NextFunction) {
    try {
      const filters = campaignFilterSchema.parse(req.query);
      const data = await campaignsService.getCampaignsList(req.tenantId!, filters);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getCampaignKpis(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await campaignsService.getCampaignKpis(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getCampaignAlerts(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await campaignsService.getCampaignAlerts(req.tenantId!);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getCampaignById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const data = await campaignsService.getCampaignById(req.tenantId!, id);
      if (!data) {
        return res.status(404).json({ success: false, error: 'Campagne introuvable' });
      }
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async createCampaign(req: Request, res: Response, next: NextFunction) {
    try {
      const input = createCampaignSchema.parse(req.body);
      const data = await campaignsService.createCampaign(req.tenantId!, input);
      res.status(201).json({ success: true, data, message: 'Campagne créée avec succès' });
    } catch (error) {
      next(error);
    }
  }

  async updateCampaign(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const input = updateCampaignSchema.parse(req.body);
      const data = await campaignsService.updateCampaign(req.tenantId!, id, input);
      if (!data) {
        return res.status(404).json({ success: false, error: 'Campagne introuvable' });
      }
      res.json({ success: true, data, message: 'Campagne mise à jour' });
    } catch (error) {
      next(error);
    }
  }

  async updateCampaignStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { status } = req.body;
      const data = await campaignsService.updateCampaignStatus(req.tenantId!, id, status);
      if (!data) {
        return res.status(404).json({ success: false, error: 'Campagne introuvable' });
      }
      res.json({ success: true, data, message: 'Statut de la campagne modifié' });
    } catch (error) {
      next(error);
    }
  }

  async deleteCampaign(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const success = await campaignsService.deleteCampaign(req.tenantId!, id);
      if (!success) {
        return res.status(404).json({ success: false, error: 'Campagne introuvable' });
      }
      res.json({ success: true, message: 'Campagne supprimée' });
    } catch (error) {
      next(error);
    }
  }

}

export const campaignsController = new CampaignsController();
