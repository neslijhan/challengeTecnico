import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  templateUrl: './primary-button.component.html',
  styleUrl: './primary-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--primary-button-bg]': 'backgroundColor()',
    '[style.--primary-button-width]': 'buttonWidth()',
  },
})
export class PrimaryButtonComponent {
  readonly label = input.required<string>();
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly ariaLabel = input<string | null>(null);
  readonly backgroundColor = input('#17a853');
  readonly buttonWidth = input('100%');
}
