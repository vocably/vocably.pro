import { Component, Input } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-srs-related-words',
  imports: [TranslocoModule],
  templateUrl: './related-words.component.html',
  styleUrl: './related-words.component.scss',
  host: {
    'data-test': 'related-words',
  },
})
export class RelatedWordsComponent {
  @Input({ required: true }) words: string[] = [];
}
