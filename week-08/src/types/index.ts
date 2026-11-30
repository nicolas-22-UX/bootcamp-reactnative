export interface User { id: number; username: string; email: string; firstName: string; lastName: string }
export interface Tokens { accessToken: string; refreshToken: string }
export interface LoginResponse extends User, Tokens {}
export interface Project { id: string; name: string; client: string; status: 'active' | 'warranty' | 'paused' }
