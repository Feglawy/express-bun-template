export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  status_code: number;
  data?: T | null;
  error?: Error | null;
}
