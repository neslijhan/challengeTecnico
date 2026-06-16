import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-state',
  imports: [RouterLink],
  template: `
    <section class="error-state">
      <p class="eyebrow">Algo salió mal</p>
      <h2>{{ title() }}</h2>
      <p>{{ description() }}</p>
      <a [routerLink]="actionUrl()" class="action">{{ actionLabel() }}</a>
    </section>
  `,
  styles: [
    `
      .error-state {
        display: grid;
        gap: 0.9rem;
        padding: 2rem;
        border-radius: 1.5rem;
        background: white;
        border: 1px solid rgba(239, 68, 68, 0.18);
      }

      .eyebrow {
        margin: 0;
        color: #dc2626;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }

      h2,
      p {
        margin: 0;
      }

      .action {
        justify-self: start;
        padding: 0.85rem 1.15rem;
        border-radius: 999px;
        background: #1d4ed8;
        color: white;
        text-decoration: none;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorStateComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly actionLabel = input.required<string>();
  readonly actionUrl = input.required<string>();
}
