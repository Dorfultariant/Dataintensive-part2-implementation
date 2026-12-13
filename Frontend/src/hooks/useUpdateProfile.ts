import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserProfile, updateProfileApi } from "@/api/userApi";
import type {
  UpdateProfileRequest,
  UserModel,
  UserProfileResponse,
} from "@/types/models";
import {
  storeJWTToken,
} from "@/services/utils";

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
      if (res.token) {
        storeJWTToken(res.token); // store updated JWT if organizer account
      }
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
  async function fetchProfile(): Promise<UserModel> {
    setLoading(true);
    setError(null);

    try {
      const res = await getUserProfile();
      return res;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Profile fetch failed";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return {
    updateProfile,
    fetchProfile,
    loading,
    error,
  };
}
