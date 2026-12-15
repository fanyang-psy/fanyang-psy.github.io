(function(){
'use strict';
// Keep gift distribution, decoration expiration, portraits and simulation intact.
// The Life panel has one citywide gift list, not a second copy for the selected resident.
const originalGiftCard=santaGiftCard;
santaGiftCard=function(c){return tab==='life'?'':originalGiftCard(c)};
const originalAllGifts=santaAllGifts;
santaAllGifts=function(){
 const active=santaDecorList().some(d=>d.expires>S.minute&&SANTA_DECOR[d.type]);
 return active||festivalVisitorActive()?.kind==='santa'?originalAllGifts():'';
};
// The large automatic transformation gallery does not belong in the daily feed.
// Existing resident/friend strips, character editing and expression preview remain.
morphGallery=function(){return ''};
renderDynamic();
})();