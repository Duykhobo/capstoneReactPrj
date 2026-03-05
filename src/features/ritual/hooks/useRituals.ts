import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ritualService } from "../service";
import type { RitualCreateDto, RitualUpdateDto } from "../type";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/shared/constants";

export function useCreateRitual() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RitualCreateDto) => ritualService.create(data),
    onSuccess: () => {
      toast.success("Create ritual successfully");
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.RITUALS,
      });
      navigate("/admin/rituals");
    },
  });
}

export function useUpdateRitual() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: RitualUpdateDto }) => ritualService.update(id, data),
    onSuccess: (_data, variables) => {
      toast.success("Update ritual successfully");
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.RITUALS,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.RITUAL_DETAIL(variables.id),
      });
      navigate("/admin/rituals");
    },
  });
}

export function useDeleteRitual() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ritualService.remove(id),
    onSuccess: () => {
      toast.success("Delete ritual successfully");
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.RITUALS,
      });
    },
  });
}

export function useRitualDetail(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.RITUAL_DETAIL(id),
    queryFn: () => ritualService.getById(id),
    enabled: !!id,
  });
}

export function useRitualCategories() {
  return useQuery({
    queryKey: QUERY_KEYS.RITUAL_CATEGORIES,
    queryFn: () => ritualService.getSelectOptions(),
    staleTime: 10 * 60 * 1000,
  });
}
