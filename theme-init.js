/* Ustawia motyw zanim strona się narysuje (bez błysku w złym kolorze). Czyta zapisane ustawienie z localStorage. */
(function(){
  try{
    var m=JSON.parse(localStorage.getItem("zuzel.v1.meta")||"{}");
    var t=m.settings&&m.settings.theme;
    if(t==="light"){
      document.documentElement.setAttribute("data-theme","light");
      var mt=document.querySelector('meta[name="theme-color"]');
      if(mt)mt.setAttribute("content","#faf5ea");
    }
  }catch(e){}
})();
