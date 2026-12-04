const navItems = [
  ["home","首页","index.html"],["research","研究方向","research.html"],["publications","学术论文","publications.html"],
  ["projects","科研项目","projects.html"],["datasets","数据与代码","datasets.html"],["people","团队成员","people.html"],
  ["news","实验室动态","news.html"],["join","加入我们","join.html"]
];
const page = document.body.dataset.page || "home";
const header = document.getElementById("site-header");
header.innerHTML = `
<header class="site-header"><div class="container nav-wrap">
<a class="brand" href="index.html" aria-label="工业数据智能实验室首页"><span class="brand-mark">I<span>D</span></span><span class="brand-text"><b>IDIL</b><small>工业数据智能实验室</small></span></a>
<button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span></button>
<nav class="main-nav">${navItems.map(([id,label,url])=>`<a class="${page===id?'active':''}" href="${url}">${label}</a>`).join("")}<a class="nav-contact" href="contact.html">联系我们 <span>↗</span></a></nav>
</div></header>`;
const footer = document.getElementById("site-footer");
footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-top"><div><a class="brand footer-brand" href="index.html"><span class="brand-mark">I<span>D</span></span><span class="brand-text"><b>IDIL</b><small>工业数据智能实验室</small></span></a><p>以工程洞察驱动工业智能，<br>让机械系统更加可靠。</p></div><div class="footer-links"><div><b>网站导航</b><a href="research.html">研究方向</a><a href="publications.html">学术论文</a><a href="datasets.html">数据与代码</a></div><div><b>联系我们</b><a href="people.html">团队成员</a><a href="join.html">加入我们</a><a href="contact.html">联系我们</a></div></div></div><div class="footer-bottom"><span>© <span id="year"></span> 东北大学工业数据智能实验室</span><span>中国 · 东北大学</span></div></div></footer>`;
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));document.querySelector(".main-nav").classList.toggle("nav-open",!open);});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector(".main-nav").classList.remove("nav-open");toggle.setAttribute("aria-expanded","false");}));