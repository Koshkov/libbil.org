
class searchbarModule extends HTMLElement {
    #shadow;

    constructor(){
        super()
        this.#shadow = this.attachShadow({mode: 'open'});
    }

    connectedCallback(){
        this.render();
    }

    render(){
        this.#shadow.innerHTML = `
        <section class="libsearch">
            <script async src="https://cse.google.com/cse.js?cx=35c011ac10f24499a"></script>
            <div class="gcse-searchbox"></div>
            <div class="gcse-searchresults"></div>
        </section>
        `
    }
}

customElements.define('searchbar-module',searchbarModule)