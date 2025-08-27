import { Component } from '../core/Component';

export class List extends Component {
  setup() {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';

    const $heading = document.createElement('h2');
    $heading.className = 'donates-container__title';
    $heading.textContent = 'Список донатов';

    const $itemContainer = document.createElement('div');
    $itemContainer.className = 'donates-container__donates';

    this.$listContainer = $itemContainer;

    this.$rootElement.appendChild($heading);
    this.$rootElement.appendChild($itemContainer);
  }

  addItem(item) {
    this.$listContainer.appendChild(item.$rootElement);
  }
}
