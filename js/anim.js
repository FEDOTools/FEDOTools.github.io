window.onload = function()
{
	const elems = document.querySelectorAll("*")
	elems.forEach((elem, index) =>
	{
		const v = window.getComputedStyle(elem).getPropertyValue("--index");
		console.log(v);
		if (v)
		{
			const n = parseInt(v);
			if (!isNaN(n))
			{
				const delay = 0.1 * n;
				
				elem.style.animation = "fade 0.75s ease-out";
				elem.style.animationDelay = delay + "s";
				elem.style.animationFillMode = "forwards";
				elem.style.opacity = "0";
			}
		}
	});
}