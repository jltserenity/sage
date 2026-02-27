const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
      font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
    }

    .card {
      border: 1px solid var(--border, #d8d8df);
      border-radius: 12px;
      background: var(--surface, #ffffff);
      padding: 1rem;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
    }

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
    }

    p {
      margin: 0;
      color: var(--text-muted, #5e6472);
    }
  </style>

  <article class="card">
    <h2><slot name="title">Web Component</slot></h2>
    <p><slot>Start prototyping in plain HTML, CSS, and TypeScript.</slot></p>
  </article>
`;

export class HelloCard extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("hello-card", HelloCard);
