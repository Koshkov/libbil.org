class listservModule extends HTMLElement {
    #shadow;
    #data; 

    constructor(){
        super();
        this.#shadow = this.attachShadow({mode: 'open'});
        this.#data = null;
        //this.shadowRoot.appendChild(libbil_module.content.cloneNode(true));
    }

    async connectedCallback(){
		try{
			const response = await fetch("../data/listservs.json");
			if(!response.ok){
				throw new Error("HTTP error" + response.status);
			}
			this.#data = await reponse.json()
		} catch(err) {
			this.#data = null;
		}
		/*
        const tpl = this.querySelector('template');
        console.log(`Here ${tpl}`);
        if(tpl){
            try{
                this.#data = JSON.parse(tpl.content.textContent.trim());
            }catch(ex){
                console.error("Invalid JSON in <template>",ex);
                this.#data = null;
            }
        }*/
        this.render();
    }

    render(){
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
        ${this.#data.listservs.map(l =>
            `<p><a href="${l.url}">${l.owner}</a></p>`
        ).join('')}
        </section>
        `;
    }
}
customElements.define('listserv-module', listservModule)
