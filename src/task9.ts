interface Container<T> {
  items: T[];
  addItem(item: T): void;
  getItem(index: number): T | undefined;
}

const numberContainer: Container<number> = {
  items: [],
  addItem(item: number) {
    this.items.push(item);
  },
  getItem(index: number): number | undefined {
    return this.items[index];
  },
};

const stringContainer: Container<string> = {
  items: [],
  addItem(item: string) {
    this.items.push(item);
  },
  getItem(index: number): string | undefined {
    return this.items[index];
  },
};

function getLastElement<T>(container: Container<T>): T | undefined {
  return container.items[container.items.length - 1];
}

numberContainer.addItem(10);
numberContainer.addItem(20);
numberContainer.addItem(30);

console.log(numberContainer.getItem(0));
console.log(numberContainer.getItem(1));
console.log(numberContainer.getItem(2));

stringContainer.addItem("lemon");
stringContainer.addItem("pomelo");
stringContainer.addItem("apple");

console.log(stringContainer.getItem(0));
console.log(stringContainer.getItem(1));
console.log(stringContainer.getItem(2));

console.log(getLastElement(numberContainer));
console.log(getLastElement(stringContainer));
