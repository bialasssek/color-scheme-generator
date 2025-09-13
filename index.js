const submitBtn = document.getElementById("submitBtn");
const colorInput = document.getElementById("colorInput");
const form = document.querySelector("form");
const colorsEl = document.querySelector(".colors-wrap");

colorInput.addEventListener("input", () => {
	submitBtn.style.backgroundColor = colorInput.value;
});

form.addEventListener("submit", renderColors);

function renderColors(e) {
	e.preventDefault();

	const colorInputValue = document.getElementById("colorInput").value.slice(1);
	const selectedMode = document.getElementById("selectScheme").value;

	console.log(colorInputValue, selectedMode);

	fetch(
		`https://www.thecolorapi.com/scheme?hex=${colorInputValue}&mode=${selectedMode}&count=5`
	)
		.then((res) => res.json())
		.then((data) => {
			colorsEl.innerHTML = ""; // Clear previous colors

			data.colors.forEach((colorWrap) => {
				console.log(colorWrap);
				colorsEl.innerHTML += `
    <section class="color-wrap">
        <div class="color-block" style="background-color: ${colorWrap.hex.value};">
            <button class="copy-btn" style="background-color:${colorWrap.contrast.value};color:${colorWrap.hex.value}">Copy</button>
        </div>
        <h3 class="color-code">${colorWrap.hex.value}</h3>
    </section>
`;
			});
		});
}

colorsEl.addEventListener("click", function (e) {
	if (e.target.classList.contains("copy-btn")) {
		const colorCode = e.target
			.closest(".color-wrap")
			.querySelector(".color-code").textContent;
		navigator.clipboard.writeText(colorCode);

		e.target.textContent = "Copied!";
		e.target.classList.add("copied");

		setTimeout(() => {
			e.target.textContent = "Copy";
			e.target.classList.remove("copied");
		}, 2500);
	}
});
