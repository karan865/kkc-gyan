export class ApiError extends Error {
  public errors?: any[];
  public status?: number;

  constructor(message: string, status?: number, errors?: any[]) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}
