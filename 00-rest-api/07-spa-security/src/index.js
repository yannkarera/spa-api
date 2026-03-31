import './components/Svg.js';

import { router } from './router/Router.js';
import { ROUTES } from './config/constants.js';

import { HomePage } from './pages/HomePage.js';
import { NotFoundPage } from './pages/NotFoundPage.js';
import { SpotDetailPage } from './pages/SpotDetailPage.js';
import { AddSpotPage } from './pages/AddSpotPage.js';
import { FavSpotsPage } from './pages/FavSpotPage.js';

window.toggleFavorite = async (spot) => {
  let favorites = JSON.parse(localStorage.getItem('fish_favorites')) || []

  const index = favorites.findIndex(f => f.id === spot.id)

  if (index > -1){
    favorites.splice(index, 1);
  }else{
    favorites.push(spot);
  }

  localStorage.setItem('fish_favorites', JSON.stringify(favorites))
  location.reload()

}

router
  .addRoute(ROUTES.HOME, HomePage)
  .addRoute(ROUTES.SPOT_DETAIL, SpotDetailPage)
  .addRoute(ROUTES.ADD_SPOT, AddSpotPage)
  .addRoute(ROUTES.FAVORITES, FavSpotsPage)
  .setNotFound(NotFoundPage);

document.addEventListener('DOMContentLoaded', () => {
  router.start();
});
