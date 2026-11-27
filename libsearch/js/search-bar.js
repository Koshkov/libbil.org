const sb = document.createElement('template');

sb.innerHTML = `
<section>
    <script async src="https://cse.google.com/cse.js?cx=35c011ac10f24499a">
    </script>
    <div class="gcse-searchbox"></div>
    <div class="gcse-search"></div>
    <div class="gcse-searchresults"></div>
</section>
`
class searchBar extends HTMLElement {
    constructor(){
        super()
        this.attachShadow({mode: 'open'});
        this.shadowRoot.appendChild(sb.content.cloneNode(true));
    }
}
customElements.define('search-bar',searchBar)