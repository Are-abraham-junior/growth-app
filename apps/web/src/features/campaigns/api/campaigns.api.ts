import { apiClient } from '../../../lib/api-client.js';
import {
  CampaignDTO,
  CampaignKpisDTO,
  CampaignAlertDTO,
  CampaignDetailDTO,
  CreateCampaignInput,
  UpdateCampaignInput,
  CampaignFilterInput,
  CampaignStatus,
} from '../types/campaign.types.js';

export const campaignsApi = {
  async getCampaigns(filters?: CampaignFilterInput): Promise<CampaignDTO[]> {
    const res = await apiClient.get<{ success: boolean; data: CampaignDTO[] }>('/campaigns', {
      params: filters,
    });
    return res.data.data;
  },

  async getKpis(): Promise<CampaignKpisDTO> {
    const res = await apiClient.get<{ success: boolean; data: CampaignKpisDTO }>('/campaigns/kpis');
    return res.data.data;
  },

  async getAlerts(): Promise<CampaignAlertDTO[]> {
    const res = await apiClient.get<{ success: boolean; data: CampaignAlertDTO[] }>('/campaigns/alerts');
    return res.data.data;
  },

  async getCampaignById(id: string): Promise<CampaignDetailDTO> {
    const res = await apiClient.get<{ success: boolean; data: CampaignDetailDTO }>(`/campaigns/${id}`);
    return res.data.data;
  },

  async createCampaign(input: CreateCampaignInput): Promise<CampaignDTO> {
    const res = await apiClient.post<{ success: boolean; data: CampaignDTO }>('/campaigns', input);
    return res.data.data;
  },

  async updateCampaign(id: string, input: UpdateCampaignInput): Promise<CampaignDTO> {
    const res = await apiClient.patch<{ success: boolean; data: CampaignDTO }>(`/campaigns/${id}`, input);
    return res.data.data;
  },

  async updateCampaignStatus(id: string, status: CampaignStatus): Promise<CampaignDTO> {
    const res = await apiClient.patch<{ success: boolean; data: CampaignDTO }>(`/campaigns/${id}/status`, { status });
    return res.data.data;
  },

  async deleteCampaign(id: string): Promise<void> {
    await apiClient.delete(`/campaigns/${id}`);
  },
};
