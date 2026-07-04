class LoginForm extends HTMLElement {

    connectedCallback() {

        this.innerHTML = `

        <div class="login-card">

        <h1>ACME.</h1>

        <p>Sistema de Gestión de Producción.</p>

        <form id="loginForm">

        <label for="identification">
        Identificación.
        </label>

        <input
        type="text"
        id="identification"
        placeholder="Ingrese su identificación."
        required
        >

        <label for="password">
        Contraseña.
        </label>

        <input
        type="password"
        id="password"
        placeholder="Ingrese su contraseña."
        required
        >

        <button type="submit">
        Ingresar.
        </button>

        <p class="register">

        ¿No tienes una cuenta?

        <a href="register.html">

        Registrese.

        </a>

        </p>

        </form>

        </div>

        `;

        const form = this.querySelector("#loginForm");

        form.addEventListener("submit", (event) => {

        event.preventDefault();

        const login = {

        identification: this.querySelector("#identification").value,

        password: this.querySelector("#password").value

        };

        console.log(login);

        });

    }

}

customElements.define("login-form", LoginForm);