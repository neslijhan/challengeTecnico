import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import {
  AccordionComponent,
  AccordionItem,
} from '../../../../shared/components/accordion/accordion.component';
import { Product } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-product-description',
  imports: [AccordionComponent],
  template: `
    <app-accordion
      [items]="items()"
      [openItemIds]="openItemIds()"
      (openItemIdsChange)="openItemIdsChange.emit($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDescriptionComponent {
  readonly product = input.required<Product>();
  readonly openItemIds = input<string[]>(['long-description']);
  readonly openItemIdsChange = output<string[]>();

  protected readonly items = (): AccordionItem[] => [
    {
      id: 'long-description',
      title: 'Descripción larga',
      content: this.product().longDescription,
    },
    {
      id: 'composition',
      title: 'Composición',
      content: this.product().composition ?? 'Información no disponible.',
    },
    {
      id: 'contraindications',
      title: 'Contraindicaciones',
      content: this.product().contraindications ?? 'Información no disponible.',
    },
  ];
}
