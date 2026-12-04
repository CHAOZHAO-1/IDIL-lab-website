const navItems = [
  ["home","Home","index.html"],["research","Research","research.html"],["publications","Publications","publications.html"],
  ["projects","Projects","projects.html"],["datasets","Datasets & Code","datasets.html"],["people","People","people.html"],
  ["news","News","news.html"],["join","Join Us","join.html"]
];
const page = document.body.dataset.page || "home";
const header = document.getElementById("site-header");
header.innerHTML = `
<header class="site-header"><div class="container nav-wrap">
<a class="brand" href="index.html" aria-label="IDIL home"><span class="brand-mark">I<span>D</span></span><span class="brand-text"><b>IDIL</b><small>INDUSTRIAL DATA INTELLIGENCE LAB</small></span></a>
<button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span></button>
<nav class="main-nav">${navItems.map(([id,label,url])=>`<a class="${page===id?'active':''}" href="${url}">${label}</a>`).join("")}<a class="nav-contact" href="contact.html">Contact <span>↗</span></a></nav>
</div></header>`;
const footer = document.getElementById("site-footer");
footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-top"><div><a class="brand footer-brand" href="index.html"><span class="brand-mark">I<span>D</span></span><span class="brand-text"><b>IDIL</b><small>INDUSTRIAL DATA INTELLIGENCE LAB</small></span></a><p>Engineering insight for intelligent<br>and reliable mechanical systems.</p></div><div class="footer-links"><div><b>EXPLORE</b><a href="research.html">Research</a><a href="publications.html">Publications</a><a href="datasets.html">Datasets &amp; Code</a></div><div><b>CONNECT</b><a href="people.html">People</a><a href="join.html">Join Us</a><a href="contact.html">Contact</a></div></div></div><div class="footer-bottom"><span>© <span id="year"></span> Industrial Data Intelligence Laboratory</span><span>Northeastern University · China</span></div></div></footer>`;
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));document.querySelector(".main-nav").classList.toggle("nav-open",!open);});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector(".main-nav").classList.remove("nav-open");toggle.setAttribute("aria-expanded","false");}));