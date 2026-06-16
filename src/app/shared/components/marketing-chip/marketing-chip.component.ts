import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import {
  MARKETING_CHIP_CATALOG,
  MarketingChipCode,
  MarketingChipDefinition,
} from '../../models/marketing-chip.model';

@Component({
  selector: 'app-marketing-chip',
  templateUrl: './marketing-chip.component.html',
  styleUrl: './marketing-chip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MarketingChipComponent {
  readonly type = input.required<MarketingChipCode>();
  readonly label = input.required<string>();

  protected readonly config = computed<MarketingChipDefinition>(() => MARKETING_CHIP_CATALOG[this.type()]);
}
