# libbil

libbil is intended to be a small, light weight learning resource for information
professionals. It includes several stand alone modules with games, information
resources, and research tools for those studying to be information professionals
or those already in the field.

## Tech Stack

libbil is designed only to use native web technologies. I have avoided using 
frameworks, site builders, or other technologies. This site makes use of
HTML5, CSS3, and vanilla JavaScript. To make the site scalable, the web 
components API to build custom elements that can be used to give the site a
consistent look and feel.

This also allows beginners and students to practice the basics of 
HTML/CSS/JavaScript without needing to learn a specific framework. Learning
to use web components will also teach students some fundamentals of object 
oriented programming.

Finally, there is a very practical reason that I have decided not to use any
server side languages and that has to do with cost. Serving static webpages is
no practically free. This website is served using Cloudflare Pages which comes
with a SSL certificate, DDoS protection, and CDN for free. You can't beat that.

## Contributing a module

To contribute a libbil module, create a project with the following folder 
structure.

```
module_directory/
 |-- js/
     |-- custom-module.js
 |-- img/
 |-- index.html
```
**Note:** For complete examples, look at the `modules` directory.

Your `index.html` file should  be structured as follows:

```
<!DOCTYPE html>
<html>
    <head>
        <title>{Page Title}</title>
        <meta charset="UTF-8"/>
        <meta name="description" content="{Content}" />
        <meta name="author" content="{Author}"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" type="text/css" href="/css/style.css" />
        <script src="js/site-footer.js" type="text/javascript" defer></script>
        <script src="js/site-header.js" type="text/javascript" defer></script>
        <!-- Load additional scripts with the defer attribute  -->
    </head>
    <body>
        <site-header></site-header>
        <main>
            <!-- HTML content goes here -->
        </main>
        <site-footer></site-footer>
    </body>
</html>
```
## Creating a Custom Component

This project uses web components to create portable/custom elements that can
be reused. Components should be placed in the `js` directory of your 
`module_directory`.

**Note:** Components that are designed to be used globally across all libbil 
pages/modules should be placed in the root `js` directory.

```
class customModule extends HTMLElement {
    #shadow;

    constructor(){
        super();
        this.#shadow = this.attachShadow({mode: 'open'});
    }

    connectedCallback(){
        this.render();
    }

    render(data){
        this.#shadow.innerHTML =`
        <style>
        </style>
        <section>
            <!-- Some custom HTML -->
        <section>
        `;
    }
}

customElements.define('custom-module', customModule)
```
After defining your custom module, you can use it in your project by adding
a `<script>` tag in the header of your `index.html` file.
```
<head>
    ...
    <script src="js/custom-module.js" type="text/javascript" defer></script>
</head>
    ...
    <main>
        <custom-module></custom-module>
    </main>
    ...
</body>
```
## Using Styles

*Coming soon!*