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
    ian: { src: 'assets/avatars/ian.jpg', alt: 'Ian Brown' },
    squire: { src: 'assets/avatars/squire.jpg', alt: 'John Squire' },
    liam: { src: 'assets/avatars/liam.jpg', alt: 'Liam Gallagher' },
    noel: { src: 'assets/avatars/noel.jpg', alt: 'Noel Gallagher' },
    damon: { src: 'assets/avatars/damon.jpg', alt: 'Damon Albarn' },
    graham: { src: 'assets/avatars/graham.jpg', alt: 'Graham Coxon' },
    morrissey: { src: 'assets/avatars/morrissey.jpg', alt: 'Morrissey' },
    marr: { src: 'assets/avatars/marr.jpg', alt: 'Johnny Marr' },
    waters: { src: 'assets/avatars/waters.jpg', alt: 'Roger Waters' },
    gilmour: { src: 'assets/avatars/gilmour.jpg', alt: 'David Gilmour' },
    densmore: { src: 'assets/avatars/densmore.jpg', alt: 'John Densmore' },
    manzarek: { src: 'assets/avatars/manzarek.jpg', alt: 'Ray Manzarek' },
    pete: { src: 'assets/avatars/pete.jpg', alt: 'Pete Doherty' },
    carl: { src: 'assets/avatars/carl.jpg', alt: 'Carl Barât' },
    sting: { src: 'assets/avatars/sting.jpg', alt: 'Sting' },
    copeland: { src: 'assets/avatars/copeland.jpg', alt: 'Stewart Copeland' },
    psimon: { src: 'assets/avatars/psimon.jpg', alt: 'Paul Simon' },
    garfunkel: { src: 'assets/avatars/garfunkel.jpg', alt: 'Art Garfunkel' },
    lindsey: { src: 'assets/avatars/lindsey.jpg', alt: 'Lindsey Buckingham' },
    stevie: { src: 'assets/avatars/stevie.jpg', alt: 'Stevie Nicks' },
    lars: { src: 'assets/avatars/lars.jpg', alt: 'Lars Ulrich' },
    mustaine: { src: 'assets/avatars/mustaine.jpg', alt: 'Dave Mustaine' }
  };

  const api = {};
  Object.keys(META).forEach((id) => {
    const m = META[id];
    api[id] = () => `<img class="avatar-img" src="${m.src}" alt="${m.alt}" />`;
  });
  return api;
})();
