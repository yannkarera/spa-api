import { SpotList } from "../components/SpotList.js"; // N'oublie pas le .js si tu n'utilises pas de bundler

export async function FavSpotsPage() {
    // 1. CRITIQUE : Il faut PARSER le JSON. 
    // localStorage renvoie du texte, .map() a besoin d'un tableau.
    const storageData = localStorage.getItem('fish_favorites');
    const favorites = storageData ? JSON.parse(storageData) : [];
   
    // 2. Utilisation de SpotList
    const mainContent = favorites.length > 0 
        ? SpotList({ spots: favorites }) // SpotList retournera le HTML des cartes
        : `
        <div class="flex flex-col items-center justify-center py-20 bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-200 mt-8">
            <svg-icon src="icons/lucide-Heart-Filled.svg" width="64" height="64" color="var(--color-neutral-300)"></svg-icon>
            <p class="text-neutral-600 mt-4 text-lg font-body">Vous n'avez pas encore de favoris.</p>
            <a href="/" data-link class="mt-6 px-6 py-2 bg-primary-500 text-white rounded-full font-semibold hover:opacity-90 transition-all shadow-md active:scale-95 text-center">
                Explorer les coins de pêche
            </a>
        </div>`;

    return `
        <div class="max-w-7xl mx-auto px-6 py-10 animate-[fadeIn_0.4s_ease-out]">
            <header class="flex flex-col gap-2 border-b border-neutral-200 pb-6">
                <div class="flex items-center gap-3">
                    <svg-icon src="icons/lucide-Heart-Filled.svg" width="32" height="32" color="var(--color-red)"></svg-icon>
                    <h1 class="text-neutral-900 font-bold text-2xl">Mes Favoris</h1>
                </div>
                <p class="text-neutral-600 font-body">
                    Retrouvez ici vos <strong>${favorites.length}</strong> coins de pêche préférés.
                </p>
            </header>
            <section>
                ${mainContent}
            </section>
        </div>
    `;
}