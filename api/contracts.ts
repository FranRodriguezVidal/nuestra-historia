// Contratos compartidos entre frontend y backend
// Importar desde aquí tanto en src/ como en worker/ para mantener consistencia

export interface HealthResponse {
  status: 'ok' | 'error';
  service: string;
  timestamp: string;
  version: string;
}

export interface FeedbackRequest {
  type: 'question' | 'vote' | 'comment' | 'memory';
  sectionId: string;
  value: string | string[];
}

export interface VoteRequest {
  questionId: string;
  optionId: string;
}

export interface CommentRequest {
  sectionId: string;
  text: string;
}

export interface ApiSuccessResponse {
  success: true;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
}

export type ApiResponse<T = void> = T extends void
  ? ApiSuccessResponse | ApiErrorResponse
  : ({ success: true; data: T } | ApiErrorResponse);
