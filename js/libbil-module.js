class libbilModule extends HTMLElement {
    #shadow;
    constructor(){
        super();
        this.#shadow = this.attachShadow({mode: 'open'});
    }

    connectedCallback(){
        this.loadData();
    }

    async loadData(){
        try{
			const response = await fetch("/data/routes.json");
			if(!response.ok){
				throw new Error("HTTP error" + response.status);
			}
			var d = await response.json()
            this.render(d);
		} catch(err) {
            console.error("Error fetching data!", err);
		}
    }

    render(data){
        this.#shadow.innerHTML =`
        <style>
            section{
                display: grid;
                grid-template-columns: 1fr 1fr 1fr;
                grid-column-gap: 1em;
                grid-row-gap: 1em;
                margin: 1em;

                p{ margin: 0.5em;}

                article {
                    text-decoration: none;
                    color: var(--foreground);
                    border: var(--border);
                    box-shadow: var(--box-shadow);
                    border-radius: var(--br);
                    width: 100%; height: 100%;
                    transition: ease-in-out 0.5s;
                }

                article:hover{
                    box-shadow: none;
                }

                h2{ margin: 0em; }

               a{
                    text-decoration: none;
                    color: var(--foreground);
                }

                header{
                    padding: 0.25em;
                    border-bottom: var(--border);
                    background-color: var(--primary);
                }
            }
        </style>
        <section>
        ${data.routes.map(r =>
            `<article>
                <header>
                    <a  href="/module/${r.href}/index.html">
                        <h2>${r.title}</h2>
                    </a>
                </header>
                <p>${r.desc}</p>
            </article>
            `
        ).join('')}
        </section>
        `;
    }
}
customElements.define('libbil-module', libbilModule)