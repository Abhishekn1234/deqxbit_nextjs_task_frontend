import { apiClient } from "@/api/apiinterceptor";
import { AuthResponse } from "@/entities/authresponse";
import { LoginData } from "@/entities/logindata";
import { RegisterData } from "@/entities/registerdata";

const authservices = {
  login: async (data: LoginData) => {
    return apiClient<AuthResponse>(
      "/users/login",
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      false
    );
  },

  register: async (data: RegisterData) => {
    return apiClient<AuthResponse>(
      "/users/register",
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      false
    );
  },
};

export default authservices;