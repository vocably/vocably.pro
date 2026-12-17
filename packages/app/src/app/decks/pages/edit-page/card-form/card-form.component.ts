import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { CardExtra, CardItem, SrsCard } from '@vocably/model';
import { pick } from 'lodash-es';

export type CardFormEntity = Pick<
  SrsCard,
  'source' | 'definition' | 'translation' | 'partOfSpeech' | 'example'
> & {
  extra: Required<Pick<CardExtra, 'synonyms'>>;
};

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss'],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    TranslocoModule,
    MatChipsModule,
    MatIcon,
  ],
})
export class CardFormComponent implements OnInit {
  @Input() item!: CardItem;
  @Output() save = new EventEmitter<CardFormEntity>();
  @Output() cancel = new EventEmitter();

  model!: CardFormEntity;

  readonly separatorKeyCodes = [ENTER, COMMA];

  constructor() {}

  ngOnInit(): void {
    this.model = {
      ...pick(this.item.data, [
        'source',
        'definition',
        'translation',
        'partOfSpeech',
        'example',
      ]),
      extra: {
        synonyms: [...(this.item.data.extra?.synonyms ?? [])],
      },
    };
  }

  addRelatedWord(event: MatChipInputEvent): void {
    const word = event.value.trim();
    if (word && !this.model.extra.synonyms.includes(word)) {
      this.model.extra.synonyms.push(word);
    }
    event.chipInput.clear();
  }

  removeRelatedWord(word: string): void {
    this.model.extra.synonyms = this.model.extra.synonyms.filter(
      (w) => w !== word
    );
  }
}
