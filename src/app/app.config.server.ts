import { mergeApplicationConfig, ApplicationConfig, REQUEST } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';

import { APP_BASE_URL, DEFAULT_APP_BASE_URL } from './core/config/app-base-url.token';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: APP_BASE_URL,
      useFactory: (request: Request | null) =>
        request ? new URL(request.url).origin : process.env['PUBLIC_APP_URL'] ?? DEFAULT_APP_BASE_URL,
      deps: [REQUEST],
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
