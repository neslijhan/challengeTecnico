import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { ProductVariant } from '../../models/product.model';

@Component({
  selector: 'app-variant-selector',
  templateUrl: './variant-selector.component.html',
  styleUrl: './variant-selector.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VariantSelectorComponent {
  readonly variants = input.required<ProductVariant[]>();
  readonly selectedVariantId = input.required<string>();
  readonly selectVariant = output<ProductVariant>();
}
