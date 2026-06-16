import { InjectionToken } from '@angular/core';

export const DEFAULT_APP_BASE_URL = 'http://localhost:4000';

export const APP_BASE_URL = new InjectionToken<string>('APP_BASE_URL');
