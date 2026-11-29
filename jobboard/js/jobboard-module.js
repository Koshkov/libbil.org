class jobboardModule extends HTMLElement {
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
            const response = await fetch("https://api.libbil.org/graphql", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    query: "{ postings { title description url }}"
                })
            });

			if(!response.ok){
				throw new Error("HTTP error" + response.status);
			}
			var d = await response.json()
            this.render(d.data);
		} catch(err) {
            console.error("Error!", err);
		}
    }

    render(data){
        this.#shadow.innerHTML =`
        <style>

            section{
                max-height: 35vw;
                overflow-y: auto;
            }

            article{
				text-decoration: none;
				color: var(--foreground);
				border: var(--border);
				box-shadow: var(--box-shadow);
				border-radius: var(--br);
				width: 90%; height: 100%;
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
		${data.postings.map(l =>
            `
        <article>
        <header>
            <a href="${l.url}" target="_blank">
                <h2>${l.title}</h2>
            </a>
		</header>
            <p>${l.description}</p>
        </article>
            `
        ).join('')}
        </section>
        `;
    }
}
customElements.define('jobboard-module', jobboardModule)
