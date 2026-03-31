import { SvgIcon } from './Svg.js';

export function SpotCard(props) {
  const { id, name, type, fishs = [], image } = props;
  const favorites = JSON.parse(localStorage.getItem('fish_favorites')) || [];
  const isFav = favorites.some(f => f.id === id);

  return `
    <article class="bg-white rounded-lg overflow-hidden shadow transition-transform duration-200 cursor-pointer hover:-translate-y-1 hover:shadow-lg" onclick="window.location.href='/spots/${id}'">
      <div class="relative h-[180px] overflow-hidden">
        <img src="${image}" alt="${name}" loading="lazy" class="w-full h-full object-cover" />

     <div 
    class="fav-btn absolute top-2 right-2 size-10 flex items-center justify-center bg-white/70 rounded-full cursor-pointer transition-all hover:scale-110 active:scale-90 shadow-sm"
    onclick="event.stopPropagation(); window.toggleFavorite(${JSON.stringify(props).replace(/"/g, '&quot;')})"
  >
    <svg-icon 
      src="${isFav ? 'icons/lucide-Heart-Filled.svg' : 'icons/lucide-Heart-Outlined.svg'}" 
      width="24" 
      height="24" 
      color="${isFav ? 'color="var(--color-red)"' : 'color="var(--color-neutral-600)"'}" 
    />
  </div>
      <div class="p-4 flex flex-col gap-2">
        <h3>${name}</h3>

        <div class="flex flex-wrap items-center gap-2 text-neutral-600 text-sm">
          <span class="flex">
            <svg-icon src="icons/lucide-MapPin-Outlined.svg" width="16" height="16" />
          </span>
          <span>${type}</span>
        </div>

        <div class="flex flex-wrap items-center gap-2 text-neutral-600 text-sm">
          <span class="flex">
            <svg-icon src="icons/lucide-Fish-Outlined.svg" width="16" height="16" />
          </span>
          <span>${fishs.join(', ')}</span>
        </div>
      </div>
    </article>
  `;
}