export function validateUserName(name, users = []) {
	const regex = /^(?![._])(?!.*[._]$)(?![0-9]+$)[a-zA-Z0-9._]{3,15}$/;
	return !!name && regex.test(name) && !isExistentUser(name, users);
}

export function isExistentUser(name, users = []) {
	return users.includes(name);
}

export function validatePhone(phone) {
	const cleanNumber = phone.replace(/\D/g, '');
	const regexPhone = /^(?:\d{10}|\d{11})$/;
	setErrorMessage('errorMessage-phone', regexPhone.test(cleanNumber) ? '' : 'Telefone inválido');
	return regexPhone.test(cleanNumber);
}

export function validateEmail(email) {
	const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	setErrorMessage('errorMessage-email', regexEmail.test(email) ? '' : 'Email inválido');
	return regexEmail.test(email);
}

function setErrorMessage(id, message = '') {
	const element = document.getElementById(id);
	if (element) element.textContent = message;
}
