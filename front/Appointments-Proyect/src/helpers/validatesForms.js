export const validateRegister = (input) => {
    const errors = {};

    const nameValidate = input.name;
    nameValidate.length < 3 ? (errors.name = "Nombre debe terner mas de 3 letras") : (errors.name = "");

    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    !regexEmail.test(input.email) ? (errors.email = "Formato de email invalido") : (errors.email = "");

    const dniValidate = input.nDni;
    dniValidate.length < 6 ? (errors.nDni = "Debe tener mas de 6 letras") : (errors.nDni = "");

    const usernameValidate = input.username;
    usernameValidate.length < 5 ? (errors.username = "Nombre de usuario debe terner mas de 5 caracteres") : (errors.username = "");

    const regexContraseña = /^[a-zA-Z0-9_@$!%*?&.-]{5,10}$/;
    !regexContraseña.test(input.password) ? (errors.password = "Formato de contraseña invalida") : (errors.password = "");

    return errors;
};
