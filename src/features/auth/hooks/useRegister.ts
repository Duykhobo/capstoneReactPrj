import { authService } from "@/features/auth/service";
import type { RegisterDto } from "@/features/auth/type";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const useRegisterMutation = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (userData: RegisterDto) => authService.register(userData),
    onSuccess: () => {
      toast.success("Register success", {
        description: "Please login to get started",
      });
      navigate("/login");
    },
    onError: (error: any) => {
      toast.error("Register failed", {
        description: error.response.data.message,
      });
    },
    onSettled: () => {
      //Có thể dùng để reset form hoặc các thao tác cleanup khác
    },
  });
};
