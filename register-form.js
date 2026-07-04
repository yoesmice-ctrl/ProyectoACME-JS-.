class RegisterForm extends HTMLElement {

    connectedCallback() {

        this.innerHTML = `

        <div class="login-card">

        <h1>Crear Usuario</h1>

        <p>Complete la información</p>

        <form id="registerForm">

        <label>Identificación.</label>

        <input
        type="text"
        id="identification"
        required
        >

        <label>Nombre Completo.</label>

        <input
        type="text"
        id="name"
        required
        >

        <label>Cargo.</label>

        <input
        type="text"
        id="position"
        required
        >

        <label>Contraseña.</label>

        <input
        type="password"
        id="password"
        required
        >

        <label>Confirmar Contraseña.</label>

        <input
        type="password"
        id="confirmPassword"
        required
        >

        <button type="submit">

        Registrar

        </button>

        </form>

        </div>

        `;

        const form = this.querySelector("#registerForm");

        form.addEventListener("submit", (event) => {

        event.preventDefault();

        const password = this.querySelector("#password").value;

        const confirmPassword = this.querySelector("#confirmPassword").value;

        if (password !== confirmPassword) {

        alert("Las contraseñas no coinciden.");

        return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = {

        identification: this.querySelector("#identification").value,

        name: this.querySelector("#name").value,

        position: this.querySelector("#position").value,

        password

        };

        const exists = users.some(
        item => item.identification === user.identification
        );

        if (exists) {

        alert("Ya existe un usuario con esa identificación.");

        return;

        }

        users.push(user);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Usuario registrado correctamente.");
        
        window.location.href = "index.html";

        });

    }

}

customElements.define("register-form", RegisterForm);