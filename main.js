const btnMenu = document.getElementById('btnMenu');
const navMenu = document.getElementById('navMenu');

btnMenu.addEventListener('click', () => {
  // Toggle del menú móvil
  if (navMenu.classList.contains('hidden')) {
    // Mostrar menú móvil
    navMenu.classList.remove('hidden');
    navMenu.classList.add('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'right-0', 'bg-card-light', 'dark:bg-card-dark', 'border-t', 'border-border-light', 'dark:border-border-dark', 'shadow-lg', 'z-50');
    
    // Ajustar el contenedor interno
    const innerDiv = navMenu.querySelector('div');
    if (innerDiv) {
      innerDiv.classList.remove('gap-9');
      innerDiv.classList.add('flex-col', 'gap-4', 'p-4', 'w-full');
      // Ajustar enlaces para móvil
      innerDiv.querySelectorAll('a').forEach(link => {
        link.classList.add('py-2', 'px-3', 'hover:bg-primary/10', 'rounded');
      });
    }
  } else {
    // Ocultar menú móvil
    navMenu.classList.add('hidden');
    navMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-full', 'left-0', 'right-0', 'bg-card-light', 'dark:bg-card-dark', 'border-t', 'border-border-light', 'dark:border-border-dark', 'shadow-lg', 'z-50');
    
    // Restaurar estilos originales del contenedor interno
    const innerDiv = navMenu.querySelector('div');
    if (innerDiv) {
      innerDiv.classList.add('gap-9');
      innerDiv.classList.remove('flex-col', 'gap-4', 'p-4', 'w-full');
      // Remover estilos de móvil de los enlaces
      innerDiv.querySelectorAll('a').forEach(link => {
        link.classList.remove('py-2', 'px-3', 'hover:bg-primary/10', 'rounded');
      });
    }
  }
});