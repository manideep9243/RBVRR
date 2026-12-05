let dictionary={};
export let language='te';
try { if(localStorage.getItem('rbvrr-language')==='en') language='en'; } catch {}
export const t=key=>dictionary[key]?.[language] ?? key;
function apply(){document.documentElement.lang=language;document.title=t('footer');document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===language)));document.dispatchEvent(new Event('languagechange'));}
export async function loadJSON(path){const r=await fetch(path);if(!r.ok)throw Error('HTTP '+r.status);return r.json();}
export async function initLanguage(){dictionary=await loadJSON('data/translations.json');document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>{language=el.dataset.lang;try{localStorage.setItem('rbvrr-language',language)}catch{} apply()}));const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});apply();}
export function showError(el){el.textContent=t('error')==='error'?'సమాచారం లోడ్ కాలేదు / Unable to load data':t('error');}
