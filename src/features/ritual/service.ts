import { API_ENDPOINTS } from "@/shared/constants";
import { createBaseService } from "@/shared/services/BaseService";
import type { Ritual, RitualCategory } from "./type";
import type { RitualCreateDto, RitualFilterParams, RitualUpdateDto } from "./type";
import { apiClient } from "@/lib/axios";
import type { BaseFilterParams } from "@/shared/types";

export const ritualService = createBaseService<Ritual, RitualCreateDto, RitualUpdateDto, RitualFilterParams>({
  endpoint: API_ENDPOINTS.RITUAL.BASE,
  remove: async (id) => {
    (await apiClient.patch(`${API_ENDPOINTS.RITUAL.BASE}/${id}/soft-delete`)) as unknown as void;
  },
});

export const ritualCategoryService = createBaseService<RitualCategory, unknown, unknown, BaseFilterParams>({
  endpoint: API_ENDPOINTS.RITUAL_CATEGORY.BASE,
});
