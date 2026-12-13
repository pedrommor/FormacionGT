// Sustituir por datos PUBLICABLES validados. No insertar credenciales ni enlaces internos de SharePoint.
const sesiones = [
 {curso:'GT Estimate',fecha:'15/01/2027',hora:'10:00',url:'https://events.teams.microsoft.com/event/aae74fc0-87c5-4cc6-81eb-2db4ac9f19f9@91b3ecc9-fb6c-405c-8a18-e5768907abb7'},
 {curso:'GT Estimate',fecha:'22/01/2027',hora:'16:00',url:''},
 {curso:'Baremos de pintura',fecha:'20/01/2027',hora:'10:00',url:''},
 {curso:'Peritación avanzada',fecha:'27/01/2027',hora:'10:00',url:''}
];
const curso=document.getElementById('curso'),sesion=document.getElementById('sesion'),btn=document.getElementById('inscribir'),estado=document.getElementById('estado');
[...new Set(sesiones.map(s=>s.curso))].forEach(n=>curso.add(new Option(n,n)));
curso.addEventListener('change',()=>{
    sesion.replaceChildren(new Option(curso.value?'Selecciona una sesión':'Selecciona primero un curso',''));
    sesiones.forEach((s,i)=>{
        if(s.curso===curso.value)sesion.add(new Option(`${s.fecha} · ${s.hora}`,String(i)))});
        sesion.disabled=!curso.value;
        btn.disabled=true;
        estado.textContent='';});
    sesion.addEventListener('change',()=>{
        btn.disabled=!sesion.value;estado.textContent='';});
    btn.addEventListener('click',()=>{
        const s=sesiones[Number(sesion.value)];
        if(!s||!sesion.value)return;
        if(!/^https:\/\//i.test(s.url)){
            estado.textContent='Esta sesión aún no tiene un enlace de inscripción configurado.';
        return;
    }
    window.open(s.url,'_blank','noopener,noreferrer');});
