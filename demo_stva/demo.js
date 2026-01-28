import { Component, useState, App, reactive, loadFile } from "/dist/owl.es.js";

/**
 * Store
 */
const store = reactive({
  lines: [],

  hasLines() {
    return this.lines.length > 0;
  },

  getLine(id) {
    return this.lines.find((l) => l.id == id);
  },

  async deleteLine(id) {
    this.lines = this.lines.filter((l) => l.id != id);
    await Promise.resolve(); // This seems to cause the issue
  },
});

for (let i = 1; i <= 5; i++) {
  store.lines.push({ id: i, name: "Line " + i });
}

/**
 * OrderLineComponent
 */
class OrderLineComponent extends Component {
  static template = "LineComponent";
  static props = { line: Object };

  setup() {
    this.store = useState(store);
  }

  delete() {
    this.store.deleteLine(this.props.line.id);
  }
}

/**
 * OrderScreen
 */
class OrderScreen extends Component {
  static template = "OrderScreen";
  static components = { OrderLineComponent };

  setup() {
    this.store = useState(store);
  }

  get lines() {
    return this.store.lines;
  }
}

/**
 * Root
 */
class Root extends Component {
  static template = "Root";
  static components = { OrderScreen };

  setup() {
    this.store = useState(store);
  }

  displayOrderScreen() {
    this.store.screen = "order";
  }

  hideOrderScreen() {
    this.store.screen = "";
  }
}

const [templates] = await Promise.all([loadFile("templates.xml")]);
const rootApp = new App(Root, { name: "Demo" });
rootApp.addTemplates(templates);

await rootApp.mount(document.body);
