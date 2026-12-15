(function(){
'use strict';
// Keep gift distribution, decoration expiration, portraits and simulation intact.
// The Life panel has one citywide gift list, not a second copy for the selected resident.
// One entry only: no duplicate per-resident cards in any panel.
santaGiftCard=function(){return ''};
const originalAllGifts=santaAllGifts;
santaAllGifts=function(){
 const active=santaDecorList().some(d=>d.expires>S.minute&&SANTA_DECOR[d.type]);
 return active||festivalVisitorActive()?.kind==='santa'?originalAllGifts():'';
};
// The large automatic transformation gallery does not belong in the daily feed.
// Existing resident/friend strips, character editing and expression preview remain.
morphGallery=function(){return ''};
// Pengpeng has a nook in the shared castle interior, not a separate room map.
// Keep his private furniture records for the existing hamster routine.
const previousHomeName=homeName;
homeName=function(c){return isPengpeng(c)?FAMILY:previousHomeName(c)};
function sharedPengpengRoom(){
 if(tab!=='room'||!isPengpeng(sel()))return;
 const resident=S.characters.find(c=>isFamily(c)&&c.familyRole==='pig')||S.characters.find(isFamily);
 if(!resident)return;
 S.selected=resident.id;chosenCell=resident.room[0]?.cell??0;
 moving=false;arrangingOwned=null;roomMode='watch';
}
const previousDynamic=renderDynamic;
renderDynamic=function(){sharedPengpengRoom();return previousDynamic()};
const previousPanel=renderPanel;
renderPanel=function(){sharedPengpengRoom();return previousPanel()};
const previousRoom=room;
room=function(){
 sharedPengpengRoom();
 let html=previousRoom(),p=S.characters.find(isPengpeng);
 if(!p)return html;
 // The room switcher is for distinct homes and shared-room furniture owners.
 const start=html.indexOf('<button data-person="'+esc(p.id)+'"');
 if(start>=0){const end=html.indexOf('</button>',start);if(end>=0)html=html.slice(0,start)+html.slice(end+9)}
 return html;
};
renderDynamic();
})();