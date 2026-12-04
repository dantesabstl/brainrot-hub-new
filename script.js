(() => {
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();try{tg.setHeaderColor("#0d1726");tg.setBackgroundColor("#0d1726")}catch(e){}}
const toast=document.getElementById("toast");let timer;
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2600)}
function go(id){document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"});document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.scroll===id))}
document.querySelectorAll("[data-scroll]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.scroll)));
document.getElementById("homeBtn").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>notify(`Кейс «${b.dataset.case}»: открытие подключим после настройки сервера.`)));
document.getElementById("withdrawBtn").addEventListener("click",()=>notify("Вывод пока не подключён: минимум 50 за предмет, максимум 3 предмета."));
})();
