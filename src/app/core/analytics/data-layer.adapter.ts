import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { AnalyticsEvent } from '../../shared/models/analytics.model';

@Injectable({
  providedIn: 'root',
})
export class DataLayerAdapter {
  private readonly platformId = inject(PLATFORM_ID);

  push(event: AnalyticsEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(event);
  }
}
