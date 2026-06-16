import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-price-badge',
  templateUrl: './price-badge.component.html',
  styleUrl: './price-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceBadgeComponent {
  readonly value = input.required<number | string>();
  readonly color = input<'slate' | 'blue'>('slate');
  readonly percentage = input(true);
  readonly prefix = input('-');
}
