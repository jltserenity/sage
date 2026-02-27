import "./components/hello-card.js";

const app = document.querySelector<HTMLElement>("#app");

if (app) {
  app.innerHTML = `
    <hello-card>
      <span slot="title">Prototype Playground</span>
      Build and test native web components here.
    </hello-card>
  `;
}
