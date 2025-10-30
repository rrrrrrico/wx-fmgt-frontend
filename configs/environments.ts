export const ENV = {
  API_HOST: process.env.NEXT_PUBLIC_API_HOST || 'http://localhost:5002/v1',
  FA_KIT_URL: process.env.NEXT_PUBLIC_FA_KIT_URL || '',
  SYSTEM_MODE: process.env.NEXT_PUBLIC_SYSTEM_MODE || 'development',
  NODE_ENV: process.env.NODE_ENV || 'development',
}

export const IS_DEVELOPMENT = ENV.NODE_ENV === 'development'
export const IS_PRODUCTION = ENV.NODE_ENV === 'production'

// Use mock data when API host is not available
export const USE_MOCK_DATA = true

