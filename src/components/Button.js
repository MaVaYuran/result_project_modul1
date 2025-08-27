import { Component } from '../core/Component';

export class Button extends Component {
  setup(props) {
    this.$rootElement = document.createElement('button');
    this.$rootElement.className = props.classN;
    this.$rootElement.innerText = props.text;
    this.$rootElement.type = props.type;
    this.$rootElement.addEventListener('click', props.onClick);
    this.$rootElement.disabled = props.disabled;
  }
}
