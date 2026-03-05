import { authService } from "@/features/auth/service";
import { useAuthStore } from "@/features/auth/store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const useLogoutMutation = () => {
  const navigate = useNavigate();
  const { clearAuth } = useAuthStore();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      clearAuth();
      queryClient.removeQueries();
      toast.success("Logout success", {
        description: "Goodbye!",
      });
      navigate("/login");
    },
    onError: (error: any) => {
      toast.error("Logout failed", {
        description: error.response.data.message,
      });
    },
    onSettled: () => {
      //Có thể dùng để reset form hoặc các thao tác cleanup khác
    },
  });
};
