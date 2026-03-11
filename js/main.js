fetch('https://api.github.com/search/repositories?q=name').then((response) => {
	return response.json();
}).then((data) => {
	console.log(data);
});