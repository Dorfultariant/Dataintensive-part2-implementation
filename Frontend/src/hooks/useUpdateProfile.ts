import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProfileApi } from "@/api/userApi";
import type { UpdateProfileRequest, UserProfileResponse } from "@/types/models";

export function useUpdateProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function updateProfile(
    payload: UpdateProfileRequest,
  ): Promise<UserProfileResponse> {
    setLoading(true);
    setError(null);

    try {
      const res = await updateProfileApi(payload);
      navigate("/");
      return res;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Profile update failed";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return {
    updateProfile,
    loading,
    error,
  };
}
