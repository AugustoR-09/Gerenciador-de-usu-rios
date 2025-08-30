function closePopup(popup) {
	if (popup && popup.parentNode) {
		popup.parentNode.removeChild(popup);
	}
}

export function showAddPopup(userName) {
	const popup = document.createElement('div');
	popup.id = 'addPopup';
	popup.innerHTML = `
		<div class="container">
			<h2>Adicionar usuário</h2>
			<p>Nome: ${userName}</p>

			<form id="myForm">
				<div>
					<label for="user-phone">Telefone:</label>
					<input type="number" id="user-phone" name="user-phone" />
					<p id="errorMessage-phone"></p>
				</div>
				<div>
					<label for="user-email">Email:</label>
					<input type="email" id="user-email" name="user-email" />
					<p id="errorMessage-email"></p>
				</div>

				<button type="submit">Adicionar</button>
			</form>
			<button class="closeButton">X</button>
		</div>
	`;

	document.getElementById('main').appendChild(popup);

	popup.querySelector('.closeButton').addEventListener('click', () => closePopup(popup));
}

export function showRemovePopup(userName) {
	const popup = document.createElement('div');
	popup.id = 'removePopup';
	popup.innerHTML = `
		<div class="container">
			<h2>Remover usuário</h2>
			<p>Tem certeza que quer remover o usuário <strong>${userName.toUpperCase()}</strong>?</p>
			<div class="buttons">
				<button id="remove-yes">Sim</button>
				<button id="remove-no">Não</button>
			</div>
			<button class="closeButton">X</button>
		</div>
	`;

	document.getElementById('main').appendChild(popup);

	popup.querySelector('.closeButton').addEventListener('click', () => closePopup(popup));
	popup.querySelector('#remove-no').addEventListener('click', () => closePopup(popup));
	popup.querySelector('#remove-yes').addEventListener('click', () => closePopup(popup));
}

export function showUpdatePopup(data) {
	const popup = document.createElement('div');
	popup.id = 'updatePopup';
	popup.innerHTML = `
		<div class="container">
			<h2>Atualizar usuário</h2>
			
			<form id="updateForm">
				<div><p>ID: ${data.id}</p></div>
				
				<div>
					<label for="input-name">Nome:</label>
					<input type="text" id="input-name" placeholder="${data.name}" />
					<p id="errorMessageName"></p>
				</div>

				<div>
					<label for="inputPhone">Telefone:</label>
					<input type="number" id="inputPhone" placeholder="${data.phone}" />
					<p id="errorMessage-phone"></p>
				</div>

				<div>
					<label for="inputEmail">Email:</label>
					<input type="text" id="inputEmail" placeholder="${data.email}" />
					<p id="errorMessage-email"></p>
				</div>

				<button type="submit">Atualizar</button>
			</form>
			<button class="closeButton">X</button>
		</div>
	`;

	document.getElementById('main').appendChild(popup);

	popup.querySelector('.closeButton').addEventListener('click', () => closePopup(popup));
}
