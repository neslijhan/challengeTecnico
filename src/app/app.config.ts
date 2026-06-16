import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { APP_BASE_URL, DEFAULT_APP_BASE_URL } from './core/config/app-base-url.token';
import { ProductMockRepository } from './data-access/products/product.mock.repository';
import { ProductRepository } from './data-access/products/product.repository';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    {
      provide: ProductRepository,
      useExisting: ProductMockRepository,
    },
    {
      provide: APP_BASE_URL,
      useFactory: () => globalThis.location?.origin ?? DEFAULT_APP_BASE_URL,
    },
  ],
};
