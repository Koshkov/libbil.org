class siteFooter extends HTMLElement {
	#shadow;

    constructor(){
        super()
		this.#shadow = this.attachShadow({mode: 'open'});
    }

	connectedCallback(){
		this.render();
	}

	render(){
		const year = new Date().getFullYear().toString();
		this.#shadow.innerHTML = `
		<style>
			footer{
				font-family: inherit;
				padding: 1em;
				text-align: center;
			}
		</style>
		<footer>
			Copyleft ${year} - <a href="https://github.com/Koshkov/libbil.org">GitHub</a>.
		</footer>
		`
	}
}

customElements.define('site-footer',siteFooter)