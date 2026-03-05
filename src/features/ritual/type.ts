import type { BaseFilterParams, PaginatedResponse, SelectOption } from "@/shared/types";

export interface Ritual {
  id: string;
  name: string;
  timeOfExecution: string;
  dateLunar: string;
  dateSolar?: string;
  difficultyLevel: string;
  description?: string;
  content?: string;
  reference?: string;
  isHot: boolean;
  ritualCategoryId?: string;
  ritualCategory?: RitualCategory;
  prayers?: Prayer[];
  ritualsMedias?: RitualMedia[];
  ritualOfferings?: RitualOffering[];
  tag?: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface RitualCategory {
  id: string;
  name: string;
}

export interface Prayer {
  id: string;
  name: string;
  content: string;
  note?: string;
  description?: string;
  ritualId: string;
}

export interface RitualMedia {
  id: string;
  type: "image" | "video" | "audio" | "document";
  url?: string;
  alt?: string;
  ritualId: string;
}

export interface RitualOffering {
  id: string;
  name: string;
  description?: string;
  ritualId: string;
}

export interface Tag {
  id: string;
  name: string;
  description?: string;
}

export interface RitualFilterParams extends BaseFilterParams {
  difficultyLevel?: string;
  isHot?: boolean;
  ritualCategoryId?: string;
}

export type RitualListResponse = PaginatedResponse<Ritual>;

export interface RitualCreateDto {
  name: string;
  timeOfExecution: string;
  dateLunar: string;
  dateSolar?: string;
  difficultyLevel: string;
  description?: string;
  content?: string;
  reference?: string;
  isHot: boolean;
  ritualCategoryId?: string;
}

export type RitualUpdateDto = Partial<RitualCreateDto>;

export type RitualSelectOption = SelectOption;
