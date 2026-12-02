/* Public view: reuse already-published lesson illustrations; never load member data. */
(function (root) {
 'use strict';
 root.LEVELUP_DATA.units.forEach(function (u) {
  u.sections.forEach(function (s) {
   s.items.forEach(function (item) {
    if (!/^img\/u[12]\/[a-z0-9-]+\.jpg$/.test(item.img)) throw new Error('Unexpected lesson image');
    item.img = '../levelup/' + item.img;
   });
  });
 });
 root.GFIELD_DATA = {books: []};
})(window);
