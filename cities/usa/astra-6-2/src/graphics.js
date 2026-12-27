const iconPaths={
  guide:'<path d="M3 4.5h5.8c1.4 0 2.4.45 3.2 1.25.8-.8 1.8-1.25 3.2-1.25H21v14h-5.8c-1.4 0-2.4.45-3.2 1.25-.8-.8-1.8-1.25-3.2-1.25H3z"/><path d="M12 5.75v14"/>',
  sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  sunset:'<path d="M2 16h20M4 20h16M6.5 15.5a5.5 5.5 0 0 1 11 0M12 3v3M3.9 7.4l2.2 2M20.1 7.4l-2.2 2"/>',
  moon:'<path d="M19.9 14.35A8.3 8.3 0 0 1 9.65 4.1a8.55 8.55 0 1 0 10.25 10.25Z"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  home:'<path d="m3 11 9-7 9 7M6 10v10h12V10M10 20v-6h4v6"/>',
  reset:'<path d="M4.5 10A7.7 7.7 0 1 1 6 17M4 4v6h6"/>',
  arrow:'<path d="m8 6 6 6-6 6"/>',upRight:'<path d="M6 18 18 6M7 6h11v11"/>',
  pin:'<path d="M18.5 10.2c0 4.3-6.5 10-6.5 10s-6.5-5.7-6.5-10a6.5 6.5 0 1 1 13 0Z"/><circle cx="12" cy="10" r="2.1"/>',
  cross:'<path d="m6 6 12 12M18 6 6 18"/>',
  rotate:'<path d="M5 17c-2-1-3-2.5-3-4 0-3.2 4.5-5.5 10-5.5s10 2.3 10 5.5-4.5 5.5-10 5.5M5 12v5H1"/>',
  mouse:'<rect x="6.5" y="2.5" width="11" height="19" rx="5.5"/><path d="M12 6v4"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',play:'<path d="m8 5 10 7-10 7z" fill="currentColor" stroke="none"/>',
  layers:'<path d="m3 9 9-5 9 5-9 5ZM3 13l9 5 9-5"/>',
  signal:'<path d="M3 13h3l4 4V7l-4 4H3zM13 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  back:'<path d="M20 12H4m6-6-6 6 6 6"/>'
};
export function icon(name,size=18){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconPaths[name]+'</svg>';}
export const brand='<svg viewBox="0 0 43 43" width="42" height="42" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m2 27 19.7 10L41 27l-19.3-9.2z" stroke-width="1.6"/><path d="m2 30.8 19.7 10L41 30.8M8.5 25.7l9.3 4.4 9-4.3" stroke-width="1.4"/><path d="M13.3 26V15.4l5.3-2.6 5.1 2.6v10.8l-5.1 2.4z" fill="#91aa8d"/><path d="M18.6 28.6V17.8l5.1-2.4M13.3 15.4l5.3 2.4"/><path d="M21.7 24.5V10l4.2-2.2 4.3 2.2v14.5l-4.3 2.1z" fill="#cfddc3"/><path d="M25.9 26.6V12l4.3-2m-8.5 0 4.2 2M24 8.7V5.5l2-3 2 3v3.2"/></g></svg>';
const picture = [
  '<path fill="#8c9970" d="M3 43q9-9 16-4 12-10 22-4 7-6 18 2 6-3 12 1v9H3z"/><path fill="#dbcfad" d="M5 47 31 32h9l29 15z"/><path fill="#7b7b59" d="M8 31h2v12H8zm49-4h2v15h-2z"/><g fill="#64806a"><circle cx="9" cy="26" r="8"/><circle cx="4" cy="29" r="5"/><circle cx="14" cy="30" r="5"/><circle cx="57" cy="23" r="8"/><circle cx="64" cy="27" r="6"/></g><path fill="#a58d68" stroke="#5d6a53" d="M26 41h17v-3h-3l-1-9h-8l-1 9h-4z"/><g fill="#405a4c" stroke="#405a4c" stroke-linejoin="round"><path d="m27 24 5-2 6 1 4-4 2-1 2 3-3 2-2 4-5 1-1 4h-2l1-6-3 1-3 4-1-1 2-5-2 2-2 1z"/><path d="m34 23 1-6 3 1-1 5 3 1-1 2z"/><circle cx="36.5" cy="15.1" r="1.8"/></g><path d="M3 45h68" stroke="#8b876c"/>',
  '<path fill="#9b987a" d="M3 44h68v3H3z"/><path fill="#efe2bd" stroke="#776e59" stroke-width=".9" d="M17 44V27h7v-2l12-8 12 8v2h7v17z"/><path d="M18 27v-7h5v7m25 0v-7h5v7M31 28V13h9v15" fill="#f6e9c5" stroke="#776e59" stroke-width=".8"/><path fill="#577375" d="m16.8 20 3.8-10 3.8 10zm30 0 3.8-10 3.8 10zM30 13l5.7-12L41 13z"/><path d="M35.7 1V0M20.5 11V8m30 3V8" stroke="#6e6149"/><circle cx="35.6" cy="16" r="2.15" fill="#e5c78d" stroke="#7f7965" stroke-width=".75"/><path fill="#586d64" d="M32 44v-8q3.7-7 7.4 0v8zm-8 0v-7q2-4 4 0v7zm19 0v-7q2-4 4 0v7zM34 25v-4q1.6-3.3 3.2 0v4z"/><path fill="#af9775" d="M14 44h44v2H14z"/><path stroke="#9e8a67" d="M26 30h19M31.5 19h8.1M17 28h7m23 0h7"/>',
  '<path fill="#638e83" d="M1 41q9-3 18 0t18 0 18 0 17 0v7H1z"/><path fill="#8a5345" d="M8 36h60l-8 7H18z"/><path fill="#f3dfbc" stroke="#846e58" stroke-width=".8" d="M15 32h45v5H15zm3-8h38v8H18zm5-6h27v6H23z"/><path stroke="#a85844" stroke-width="1.6" d="M12 32h51M16 24h43M21 18h32"/><path fill="#60766c" d="M21 26h3v4h-3zm7 0h3v4h-3zm7 0h3v4h-3zm7 0h3v4h-3zm7 0h3v4h-3zm-22-6h3v3h-3zm7 0h3v3h-3z"/><path fill="#46534b" d="M39 18V5h3v13zm8 0V5h3v13z"/><path stroke="#d1a369" stroke-width="1.5" d="M38 6h5m3 0h5"/><path stroke="#ab765a" stroke-width=".65" d="m40.5 8-13 10m20-9 8 15"/><circle cx="14" cy="36" r="6.5" fill="#bf6c52" stroke="#834f3e"/><g stroke="#efd3a1" stroke-width="1"><path d="m9 32 10 8m-10 0 10-8m-5-2v12m-6-6h12"/></g><path d="M26 45h12m10-1h12" stroke="#b0c5a6"/>',
  '<path fill="#929875" d="M3 42h68v5H3z"/><path d="m6 44 59-1m-1-32-28 14" stroke="#776b50" stroke-width="1.3"/><path fill="#424f40" d="M11 37h49v5H11z"/><circle cx="20" cy="41" r="3" fill="#454b3d"/><circle cx="51" cy="41" r="3" fill="#454b3d"/><path fill="#456f57" stroke="#49664e" d="M11 20h49v17l-5 3H15l-4-2z"/><path fill="#e5c99c" d="M13 21h45v11H13z"/><path fill="#6b8170" d="M16 22h4v8h-4zm7 0h4v8h-4zm7 0h4v8h-4zm7 0h4v8h-4zm7 0h4v8h-4zm7 0h4v8h-4z"/><path fill="#9c7d55" d="M9 18h53v3H9zm6-4h40v4H15z"/><path stroke="#dbc389" d="M13 33h45m-25 3h7"/><path fill="#c29a68" d="M65 7h1v35h-1z"/><path stroke="#746c53" d="m5 8 65-1"/>'
];
const back=['#ced4ae','#e4c5a3','#dbb7a0','#d6c397'];
export function illustration(i){
  return '<svg class="landmark-art" viewBox="0 0 74 50" aria-hidden="true"><rect width="74" height="50" rx="4" fill="'+back[i]+'"/><circle cx="'+(i===1?53:55)+'" cy="12" r="7.5" fill="#f2d6a1"/><path fill="none" stroke="#f3e5c4" stroke-width="1.2" opacity=".65" d="M4 11h14m3 0h4m33 7h12M7 15h6"/>'+picture[i]+'</svg>';
}
