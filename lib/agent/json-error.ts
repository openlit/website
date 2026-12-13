export type ApiErrorBody = {
  error: {
    code: string
    message: string
    hint: string
  }
}

export function apiError(code: string, message: string, hint: string): ApiErrorBody {
  return {
    error: {
      code,
      message,
      hint,
    },
  }
}

export const OPENAPI_HINT =
  'See https://openlit.io/openapi.json for operations, scopes, and schemas.'
