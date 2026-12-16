import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { CardExtra, CardItem, SrsCard } from '@vocably/model';
import { pick } from 'lodash-es';

export type CardFormEntity = Pick<
  SrsCard,
  'source' | 'definition' | 'translation' | 'partOfSpeech' | 'example'
> & {
  extra: Pick<CardExtra, 'sideA' | 'sideB'>;
};

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss'],
  imports: [ReactiveFormsModule, FormsModule, TranslocoModule],
})
export class CardFormComponent implements OnInit {
  @Input() item!: CardItem;
  @Output() save = new EventEmitter<CardFormEntity>();
  @Output() cancel = new EventEmitter();

  model!: CardFormEntity;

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
      extra: pick(this.item.data.extra ?? {}, ['sideA', 'sideB']),
    };
  }
}
