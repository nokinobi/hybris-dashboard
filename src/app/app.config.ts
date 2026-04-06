import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { OccClient } from 'hybris-occ-adapter';

import { routes } from './app.routes';
import { BaseSiteService } from './core/service/base-site-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    OccClient
  ]
};