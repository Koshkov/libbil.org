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
        this.loading();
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
            console.error("Error fetching data!", err);
		}
    }

    loading(){
        this.#shadow.innerHTML =`
        <style>
            progress{
            }
        </style>
        <progress></progress>
        `;
    }

    render(data){
        this.#shadow.innerHTML =`
        <style>
            section{
                max-height: 35vw;
                overflow-y: auto;
                scrollbar-color: black white;
                scrollbar-width: thin;
                scrollbar-gutter: stable both-edges;
                border: solid black 0.25em;
                border-radius: 0.25em;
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

                header{
                    padding: 0.25em;
                    border-bottom: var(--border);
                    background-color: var(--primary);
                }

                p{ margin: 0.5em;}
                h2{ margin: 0em; }
                a{ color: var(--foreground); }
            }
        </style>
        <section>
		${data.postings.map(l =>
            `
            <article>
                <header>
                    <h2>${l.title}</h2>
                </header>
                <p><strong>Description:</strong> ${l.description}...</p>
                <p><a href="${l.url}" target="_blank">Read more</a></p>
            </article>
            `
        ).join('')}
        </section>
        `;
    }
}

customElements.define('jobboard-module', jobboardModule)