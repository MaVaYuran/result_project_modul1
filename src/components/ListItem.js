import { Component } from '../core/Component';
import formatDate from '../utils/date-format';
import { Button } from './Button';

export class ListItem extends Component {
  setup(props) {
    this.state = {
      id: Date.now(),
      date: new Date(),
      amount: props.amount,
    };

    const button = new Button({
      classN: 'delete-button',
      text: 'Удалить',
      type: 'submit',
      onClick: this.handleDelete.bind(this),
    });

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donate-item';
    this.$rootElement.id = this.state.id;
    const dataContent = formatDate(this.state.date);
    this.$rootElement.innerHTML = `${dataContent}&nbsp;-&nbsp;<b>${this.state.amount}</b>`;
    this.$rootElement.appendChild(button.$rootElement);
  }
  handleDelete(event) {
    this.props.onDelete();
  }
}
