import { Component } from '../core/Component';
import { Button } from './Button';

export class Form extends Component {
  setup(props) {
    this.state = {
      amount: '',
    };
    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';
    this.$rootElement.addEventListener('submit', this.handleSubmit.bind(this));

    const $label = document.createElement('label');
    $label.className = 'donate-form__input-label';
    $label.textContent = `${props.textForInput}`;

    this.$input = document.createElement('input');
    this.$input.className = 'donate-form__donate-input';
    this.$input.addEventListener('input', this.handleInput.bind(this));
    this.$input.setAttribute('name', 'amount');
    this.$input.setAttribute('type', 'number');
    this.$input.setAttribute('max', '100');
    this.$input.setAttribute('min', '1');
    this.$input.setAttribute('required', '');

    $label.appendChild(this.$input);

    const button = new Button({
      classN: 'donate-form__submit-button',
      text: 'Задонатить',
      type: 'submit',
      disabled: true,
    });
    this.$button = button;

    this.$rootElement.append($label, button.$rootElement);
  }

  get isValid() {
    const value = Number(this.state.amount);
    return value >= 1 && value <= 100;
  }

  handleInput(event) {
    event.preventDefault();
    // console.log(event.target.value);
    this.state.amount = event.target.value;
    if (this.isValid) {
      this.$button.$rootElement.disabled = false;
    } else {
      this.$button.$rootElement.disabled = true;
    }
  }

  handleSubmit(event) {
    event.preventDefault();
    if (this.isValid) {
      console.log('Form', this.state.amount);
      this.props.onSubmit(Number(this.state.amount));
    }
    this.$input.value = '';
    this.state.amount = '';
  }
}
