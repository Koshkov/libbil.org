class siteHeader extends HTMLElement {
	#shadow;
	#title;

    constructor(){
        super();
        this.#shadow = this.attachShadow({mode: 'open'});
		//this.#title = this.getAttribute("title");
		this.#title = document.title;
    }
	connectedCallback(){
		this.render();
	}

	render(){
	this.#shadow.innerHTML =`
	<style>
		h1 {
			font-family: inherit;
			text-align: center;
			font-weight: bold;
		}
	</style>
	<header>
		<h1>${this.#title}</h1>
	</header>
	`;
	}
}
customElements.define('site-header',siteHeader)


