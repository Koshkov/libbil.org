class listservModule extends HTMLElement {
    #shadow;
    #data; 

    constructor(){
        super();
        this.#shadow = this.attachShadow({mode: 'open'});
    }

    connectedCallback(){
        this.loadData();
    }

    async loadData(){
        try{
			const response = await fetch("/data/listserv.json");
			if(!response.ok){
				throw new Error("HTTP error" + response.status);
			}
			var d = await response.json()
            this.render(d);
		} catch(err) {
            console.error("Error!", err);
		}
    }

    render(data){
        this.#shadow.innerHTML =`
        <style>
            section{
				text-decoration: none;
				color: var(--foreground);
				border: var(--border);
				box-shadow: var(--box-shadow);
				border-radius: var(--br);
				width: 100%; height: 100%;
				transition: ease-in-out 0.5s;
				margin: 1em;

                p{ margin: 0.5em;}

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
		<header>
			<h2>listservs</h2>
		</header>
        ${data.listservs.map(l =>
            `<p><a href="${l.url}">${l.owner}</a></p>`
        ).join('')}
        </section>
        `;
    }
}
customElements.define('listserv-module', listservModule)
