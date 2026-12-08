import {
  Component,
  Element,
  Event,
  EventEmitter,
  Fragment,
  h,
  Prop,
} from '@stencil/core';

@Component({
  tag: 'vocably-hint-selector',
  styleUrl: 'hint-selector.scss',
  shadow: true,
})
export class VocablyLanguageSelector {
  @Element() el: HTMLElement;

  @Prop() shrinkSmall = false;
  @Prop() optionGroups: Array<
    [groupLabel: string, options: Array<[value: string, label: string]>]
  >;
  @Prop() value: string;
  @Prop() hint: string;
  @Prop() disabled = false;

  @Event() choose: EventEmitter<string>;

  private selectedLabel(): string {
    for (const [, options] of this.optionGroups) {
      const option = options.find(([value]) => value === this.value);

      if (option) {
        return option[1];
      }
    }

    return '';
  }

  render() {
    return (
      <div
        class={{
          wrapper: true,
          'shrink-small': this.shrinkSmall,
        }}
      >
        <select
          class="vocably-input-select"
          aria-label={this.hint}
          disabled={this.disabled}
          onChange={(event) =>
            this.choose.emit((event.target as HTMLSelectElement).value)
          }
        >
          {this.optionGroups.map(([groupLabel, options]) => (
            <Fragment>
              {groupLabel !== '' && (
                <optgroup label={groupLabel}>
                  {options.map(([value, label]) => (
                    <option value={value} selected={value === this.value}>
                      {label}
                    </option>
                  ))}
                </optgroup>
              )}
              {groupLabel === '' && (
                <Fragment>
                  {options.map(([value, label]) => (
                    <option value={value} selected={value === this.value}>
                      {label}
                    </option>
                  ))}
                </Fragment>
              )}
            </Fragment>
          ))}
        </select>
        {/* The select's own text is transparent: the hint and the selected
            option are shown by this label instead. Laid out by CSS alone, so
            it's already right when prerendered (SSR), with nothing to
            measure in the browser. */}
        <span class="label" aria-hidden="true">
          <span class="hint">{this.hint}</span>
          <span class="value">{this.selectedLabel()}</span>
        </span>
      </div>
    );
  }
}
