import { authService } from "@/features/auth/service";
import { useAuthStore } from "@/features/auth/store";
import { useMutation } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const useLoginMutation = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const location = useLocation();
  return useMutation({
    mutationFn: (credentital: { email: string; password: string }) => authService.login(credentital),

    onSuccess: (data) => {
      setAuth({ accessToken: data.accessToken, role: null });
      toast.success("Login success", {
        description: "Welcome back!",
      });
      const from = (location.state as any)?.from?.pathname || "/profile";
      navigate(from);
    },
    onError: (error: any) => {
      toast.error("Login failed", {
        description: error.response.data.message,
      });
    },
    onSettled: () => {
      //Có thể dùng để reset form hoặc các thao tác cleanup khác
    },
  });
};
