/* 16-bit 卡通像素风半身头像 */
window.RRAvatars = (function () {
  const META = {
    slash: { src: 'assets/avatars/slash.jpg', alt: 'Slash' },
    axl: { src: 'assets/avatars/axl.jpg', alt: 'Axl Rose' },
    paul: { src: 'assets/avatars/paul.jpg', alt: 'Paul McCartney' },
    john: { src: 'assets/avatars/john.jpg', alt: 'John Lennon' },
    mick: { src: 'assets/avatars/mick.jpg', alt: 'Mick Jagger' },
    keith: { src: 'assets/avatars/keith.jpg', alt: 'Keith Richards' },
    plant: { src: 'assets/avatars/plant.jpg', alt: 'Robert Plant' },
    page: { src: 'assets/avatars/page.jpg', alt: 'Jimmy Page' },
    ian: { src: 'assets/avatars/ian.svg', alt: 'Ian Brown' },
    squire: { src: 'assets/avatars/squire.jpg', alt: 'John Squire' },
    liam: { src: 'assets/avatars/liam.svg', alt: 'Liam Gallagher' },
    noel: { src: 'assets/avatars/noel.svg', alt: 'Noel Gallagher' },
    damon: { src: 'assets/avatars/damon.svg', alt: 'Damon Albarn' },
    graham: { src: 'assets/avatars/graham.svg', alt: 'Graham Coxon' },
    morrissey: { src: 'assets/avatars/morrissey.svg', alt: 'Morrissey' },
    marr: { src: 'assets/avatars/marr.svg', alt: 'Johnny Marr' },
    waters: { src: 'assets/avatars/waters.svg', alt: 'Roger Waters' },
    gilmour: { src: 'assets/avatars/gilmour.svg', alt: 'David Gilmour' },
    densmore: { src: 'assets/avatars/densmore.svg', alt: 'John Densmore' },
    manzarek: { src: 'assets/avatars/manzarek.svg', alt: 'Ray Manzarek' },
    pete: { src: 'assets/avatars/pete.svg', alt: 'Pete Doherty' },
    carl: { src: 'assets/avatars/carl.svg', alt: 'Carl Barât' }
  };

  const api = {};
  Object.keys(META).forEach((id) => {
    const m = META[id];
    api[id] = () => `<img class="avatar-img" src="${m.src}" alt="${m.alt}" />`;
  });
  return api;
})();
