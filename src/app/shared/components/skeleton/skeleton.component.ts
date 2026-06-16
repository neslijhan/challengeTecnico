import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  template: `<div class="skeleton" [style.minHeight.px]="height()"></div>`,
  styles: [
    `
      .skeleton {
        width: 100%;
        border-radius: 1.5rem;
        background: linear-gradient(90deg, #edf2f7, #f8fafc, #edf2f7);
        background-size: 200% 100%;
        animation: pulse 1.3s infinite linear;
      }

      @keyframes pulse {
        from {
          background-position: 200% 0;
        }
        to {
          background-position: -200% 0;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonComponent {
  readonly height = input(220);
}
