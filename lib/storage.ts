export interface StorageAdapter { get<T>(key: string): T | null; set<T>(key: string, value: T): void; remove(key: string): void; }
export const localStorageAdapter: StorageAdapter = { get: <T>(key: string) => typeof window === 'undefined' ? null : JSON.parse(window.localStorage.getItem(key) ?? 'null') as T | null, set: <T>(key: string, value: T) => { if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(value)); }, remove: (key) => { if (typeof window !== 'undefined') window.localStorage.removeItem(key); } };
export interface AuthProvider { signIn(): Promise<void>; signOut(): Promise<void>; }
export interface UploadProvider { upload(file: File): Promise<string>; }
export interface OCRProvider { extractText(file: File): Promise<string>; }
