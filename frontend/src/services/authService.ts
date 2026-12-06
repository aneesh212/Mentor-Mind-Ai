import API from "./api";

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  message?: string;
  email?: string;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export const signupUser = async (data: SignupData): Promise<{ message?: string; email?: string }> => {
  const res = await API.post("/auth/signup", data);
  return res.data;
};

export const verifyOTP = async (email: string, otp: string) => {
  const res = await API.post("/auth/verify-otp", {
    email,
    otp
  });

  return res.data;
};

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const res = await API.post("/auth/login", data);
  return res.data;
};
