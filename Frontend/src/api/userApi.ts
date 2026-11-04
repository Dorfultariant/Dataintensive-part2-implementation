import { patchJSON } from "@/services/utils";
import type { UpdateProfileRequest, UserProfileResponse } from "@/types/models";

export async function updateProfileApi(
  payload: UpdateProfileRequest,
): Promise<UserProfileResponse> {
  return await patchJSON("/user/update-profile", payload);
}
