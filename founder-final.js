document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.homepage-event__details span').forEach((element)=>{
    if(element.textContent.includes('Zen Space')) element.textContent=element.textContent.replace('Zen Space','ZEN CENTER');
  });
});
