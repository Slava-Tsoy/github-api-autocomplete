(() => {
	const debounce = (fn, delay = 0) => {
		let timeout;
		
		return function(...args) {
			clearTimeout(timeout);
			
			timeout = setTimeout(() => fn.apply(this, args), delay);
		};
	};
	const autocomplete = document.getElementById('autocomplete');
	const searchForm = document.getElementById('search-form');
	const searchInput = document.getElementById('search-input');
	const resultList = document.getElementById('result-list');
	const api = {
		uri: searchForm.dataset.uri,
		per_page: searchForm.dataset.per_page
	};

	searchForm.addEventListener('submit', (event) => event.preventDefault());

	function search() {
		let url = `${api.uri}name:${this.value}&per_page=${api.per_page}`;

		try {
			fetch(url).then((response) => {
				return response.json();
			}).then((data) => {
				showAutocomplete(data.items);
			});
		} catch (err) {
			console.error('Ошибка запроса:', err);
		}
	}

	function showAutocomplete(items) {
		clearAutocomplete();
		
		if (!items || items.length === 0) return;
		
		let ul = document.createElement('ul');
		
		ul = autocomplete.appendChild(ul);

		for (let item of items) {
			let li = document.createElement('li');
			li.textContent = item.name;
			li.addEventListener('click', () => addRepository(item));
			ul.appendChild(li);
		}

		if (searchInput.value === '') clearAutocomplete();
	}

	function clearAutocomplete() {
		autocomplete.innerHTML = '';
	}

	function addRepository(obj) {
		let card = document.createElement('div');
		let repo = {
			name: obj.name,
			owner: obj.owner.login,
			stars: obj.stargazers_count
		};

		card.className = 'card';
		card.innerHTML = `
			<dl class="card__description">
				<dt>Name:</dt>
				<dd>${repo.name}</dd>
				<dt>Owner:</dt>
				<dd>${repo.owner}</dd>
				<dt>Stars:</dt>
				<dd>${repo.stars}</dd>
			</dl>
			<div class="card__delete"></div>
		`;
		card.querySelector('.card__delete').onclick = () => removeRepository(card);

		resultList.appendChild(card);
		searchInput.value = '';

		clearAutocomplete();
	}

	function removeRepository(selector) {
		selector.remove();
	}

	searchInput.addEventListener('keyup', debounce(search, 300));
})();