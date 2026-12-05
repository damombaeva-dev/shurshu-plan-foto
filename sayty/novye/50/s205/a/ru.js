// Подсказки ошибок в полях по-русски, на любом языке браузера (Aida 05.12 22:09)
(()=>{const M=el=>{const v=el.validity,t=(el.type||'').toLowerCase(),nm=(el.getAttribute('aria-label')||el.placeholder||'').trim();
if(v.valueMissing){if(t==='checkbox'||t==='radio')return 'Поставьте отметку, без неё не получится продолжить';if(el.tagName==='SELECT')return 'Выберите вариант из списка';return nm?`Заполните поле «${nm}»`:'Заполните это поле'}
if(v.typeMismatch){if(t==='email')return 'Введите почту полностью, например name@mail.ru';if(t==='url')return 'Введите ссылку полностью';return 'Проверьте, правильно ли введено'}
if(v.patternMismatch)return el.title||(t==='tel'?'Введите номер телефона, например +7 900 123-45-67':'Проверьте, правильно ли введено');
if(v.tooShort)return `Слишком коротко: нужно не меньше ${el.minLength} символов`;if(v.tooLong)return `Слишком длинно: не больше ${el.maxLength} символов`;
if(v.rangeUnderflow)return `Должно быть не меньше ${el.min}`;if(v.rangeOverflow)return `Должно быть не больше ${el.max}`;
if(v.stepMismatch||v.badInput)return 'Введите число';return 'Проверьте, правильно ли введено'};
document.addEventListener('invalid',e=>{const el=e.target;if(!el||!el.setCustomValidity)return;el.setCustomValidity('');if(!el.validity.valid)el.setCustomValidity(M(el))},true);
const clr=e=>{const el=e.target;if(el&&el.setCustomValidity&&el.validationMessage)el.setCustomValidity('')};
document.addEventListener('input',clr,true);document.addEventListener('change',clr,true)})();
