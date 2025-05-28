import "@formkit/tempo";
import { diffYears } from "@formkit/tempo";

export const registerValidateForms = (input) => {
    const errors = {};

    if (!input.name.trim()) {
        errors.name = "Se requiere un nombre";
    } else if (input.name.length < 3) {
        errors.name = "El nombre debe tener mas de 3 letras";
    } else if (!/^[^0-9]+$/.test(input.name)) {
        errors.name = "El nombre no puede incluir numeros";
    }

    if (!input.email.trim()) {
        errors.email = "Se requiere un email";
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(input.email)) {
        errors.email = "El formato de email es incorrecto";
    }

    const difYear = diffYears(new Date(), input.birthday);
    if (!input.birthday) {
        errors.birthday = "La Fecha de nacimiento es requerida";
    } else if (difYear <= 0) {
        errors.birthday = "Fecha de nacimiento no puede ser del futuro";
    } else if (difYear > 1 && difYear < 18) {
        errors.birthday = "No se permiten menores de edad";
    }

    if (!input.nDni.trim()) {
        errors.nDni = "Se requiere numero de Dni";
    } else if (!/^[0-9]+$/.test(input.nDni)) {
        errors.nDni = "El Dni solo puede contener numeros";
    } else if (input.nDni.length < 7 || input.nDni.length > 8) {
        errors.nDni = "El Dni tiene que tener entre 7 y 8 numeros";
    }

    if (!input.username.trim()) {
        errors.username = "Se requiere nombre de usuario";
    } else if (input.username.length < 3) {
        errors.username = "El nombre de usuario debe tener mas de 3 letras";
    } else if (!/^[a-zA-ZñÑ0-9]+$/.test(input.username)) {
        errors.username = "El nombre se usuarios solo permite letras y numeros";
    }

    if (!input.password.trim()) {
        errors.password = "La contraseña es requerida";
    } else if (input.password.length < 8) {
        errors.password = "La contraseña debe tener al menos 8 caracteres";
    } else if (!/.*[A-ZÑ].*/.test(input.password)) {
        errors.password = "La contraseña debe tener al menos una mayuscula";
    } else if (!/.*[0-9].*/.test(input.password)) {
        errors.password = "La contraseña debe tener al menos un numero";
    } else if (!/.*[@.\-+*#$%&/=?!¡¿].*/.test(input.password)) {
        errors.password = "La contraseña debe tener al menos un caracter especial (@.-+*#$%)";
    }

    if (!input.password2.trim()) {
        errors.password2 = "Se requiere repetir contraseña";
    } else if (input.password2 != input.password) {
        errors.password2 = "Las contraseñas no son iguales";
    }

    return errors;
};

export const loginValidateForms = (input) => {
    const errors = {};

    if (!input.username.trim()) {
        errors.username = "Se requiere nombre de usuario";
    } else if (input.username.length < 3) {
        errors.username = "El nombre de usuario debe tener mas de 3 letras";
    } else if (!/^[a-zA-ZñÑ0-9]+$/.test(input.username)) {
        errors.username = "El nombre se usuarios solo permite letras y numeros";
    }

    if (!input.password.trim()) {
        errors.password = "La contraseña es requerida";
    } else if (input.password.length < 8) {
        errors.password = "La contraseña debe tener al menos 8 caracteres";
    } else if (!/.*[A-ZÑ].*/.test(input.password)) {
        errors.password = "La contraseña debe tener al menos una mayuscula";
    } else if (!/.*[0-9].*/.test(input.password)) {
        errors.password = "La contraseña debe tener al menos un numero";
    } else if (!/.*[@.\-+*#$%&/=?!¡¿].*/.test(input.password)) {
        errors.password = "La contraseña debe tener al menos un caracter especial (@.-+*#$%)";
    }

    return errors;
};
