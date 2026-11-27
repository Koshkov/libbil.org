//const libbil_module = document.createElement('template');

//libbil_module.innerHTML = ``

class libbilModule extends HTMLElement {
    #shadow;
    #data; 

    constructor(){
        super();
        this.#shadow = this.attachShadow({mode: 'open'});
        this.#data = null;
        //this.shadowRoot.appendChild(libbil_module.content.cloneNode(true));
    }

    connectedCallback(){
        const tpl = this.querySelector('template');
        console.log(`Here ${tpl}`);
        if(tpl){
            try{
                this.#data = JSON.parse(tpl.content.textContent.trim());
            }catch(ex){
                console.error("Invalid JSON in <tempalte>",ex);
                this.#data = null;
            }
        }

        this.render();
    }

    render(){
        this.#shadow.innerHTML =`
        <style>
            section{
                display: grid;
                grid-template-columns: 1fr 1fr 1fr;
                grid-column-gap: 1em;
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
        ${this.#data.routes.map(r =>
            `<article>
                <header>
                    <a  href="${r.href}/index.html">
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


