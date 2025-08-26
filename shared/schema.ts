export type ToolType = "seo-write" | "humanize" | "detect" | "paraphrase" | "grammar" | "improve";

export interface AIRequest {
  text: string;
}

export interface AIResponse {
  content: string;
  usage?: {
    tokens?: number;
    cost?: number;
  };
}

export interface UsageStats {
  [key: string]: number;
}

export interface ProLoginRequest {
  username: string;
  password: string;
}

export interface ProLoginResponse {
  success: boolean;
  message: string;
}
