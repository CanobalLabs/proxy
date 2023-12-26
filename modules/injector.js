// fetch wasn't working for some reason so I had to migrate to axios

async function insertCode () {
	try {
		const request = (await axios.get("https://raw.githubusercontent.com/ProdigyAPI/ProdigyGameFilePatchGenerator/master/game-files/current.js")).data;
		const cheatMenuRequest = (await axios.get("https://raw.githubusercontent.com/ProdigyAPI/ProdigyX/master/dist/extension-bundle.js")).data;
		document.documentElement.setAttribute("onreset", `${request}\nSW.Load.decrementLoadSemaphore();\n${cheatMenuRequest.replaceAll("new URL", "new window.URL")}`);
		document.documentElement.dispatchEvent(new CustomEvent("reset"));
		document.documentElement.removeAttribute("onreset");
	} catch (e) {
		alert("Failed to load hack\n" + e.message);
	}
}

if (!window.scriptIsInjected) {
	window.scriptIsInjected = true;
	setTimeout(insertCode, 1000);
	console.group("integrity patches");
	[...document.getElementsByTagName("script"), ...document.getElementsByTagName("link")].forEach(v => {
		if (v.integrity) {
			console.log(v.integrity);
			v.removeAttribute("integrity");
		}
	});
	console.groupEnd();
}