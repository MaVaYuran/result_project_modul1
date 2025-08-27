import { Component } from '../core/Component';
import { Form } from './Form';
import { List } from './List';
import { ListItem } from './ListItem';

export class App extends Component {
  setup(props) {
    this.state = {
      total: 0,
      donates: [],
    };
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';

    const $header = document.createElement('h1');
    $header.className = props.classN;
    $header.textContent = props.text;

    const $span = document.createElement('span');
    $span.textContent = `${this.state.total}`;
    $header.appendChild($span);
    this.$total = $span;

    this.$rootElement.appendChild($header);

    const donateForm = new Form({
      textForInput: 'Введите сумму в $',
      onSubmit: this.onItemCreate.bind(this),
    });
    this.$rootElement.appendChild(donateForm.$rootElement);
    const donateList = new List();
    this.$rootElement.appendChild(donateList.$rootElement);
    this.donateList = donateList;
  }

  onItemCreate(amount) {
    const item = new ListItem({
      amount: amount,
      onDelete: () => this.deleteItem(item),
    });
    console.log('donateList create', this.donateList);

    this.donateList.addItem(item);
    console.log('donateList create', this.donateList);

    this.state.donates.push(item.$rootElement);

    this.state.total += amount;

    this.$total.textContent = this.state.total;
    this.$item = item.$rootElement;
    this.$donateList = this.donateList;
  }

  deleteItem(item) {
    item.$rootElement.remove();
    this.state.donates = this.state.donates.filter((el) => el !== item);
    console.log(this.state.total);
    this.state.total -= item.state.amount;
    this.$total.textContent = this.state.total;
  }
}
