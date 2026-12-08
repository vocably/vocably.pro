import { Component, Event, EventEmitter, h, Host, Prop } from '@stencil/core';

export type TinySelectOption = {
  value: string;
  label: string;
};

/**
 * The options come in a prop rather than as child `<option>` elements, so the
 * component renders the same on the server (SSR) as in the browser.
 */
@Component({
  tag: 'vocably-tiny-select',
  styleUrl: 'tiny-select.scss',
  shadow: false,
})
export class VocablyTinySelect {
  @Prop() options: TinySelectOption[] = [];
  @Prop({ mutable: true }) value?: string;
  @Prop() label?: string;
  @Prop() disabled = false;

  @Event() choose: EventEmitter<string>;

  private handleChange = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    this.value = target.value;
    this.choose.emit(target.value);
  };

  render() {
    const selected =
      this.options.find((option) => option.value === this.value) ??
      this.options[0];

    return (
      <Host>
        <span class="tiny-select-wrapper">
          <span class="tiny-select-mirror" aria-hidden="true">
            {selected?.label ?? ''}
          </span>
          <select
            class="tiny-select-input"
            aria-label={this.label}
            disabled={this.disabled}
            onChange={this.handleChange}
          >
            {this.options.map((option) => (
              <option
                value={option.value}
                selected={option.value === selected?.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </span>
      </Host>
    );
  }
}
