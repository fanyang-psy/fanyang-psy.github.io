/* V42 — original launch-edition portrait drawing, restored verbatim from
   70f3c24bdd5c59df3fd0a48f7a0382880c5303cb, attachment-game/index.html.
   The adapter removes the historical card background for the current scenes. */
window.CampusInk=(()=>{
const styles=["古风","现代","欧美"];
function originalPortrait(st,g,other=false){let hair=st===2?(other?"#815c45":"#bc965c"):"#302d35",skin="#f0c7ad",coat=st===0?(other?"#667f79":"#ba7779"):st===1?(other?"#768b9c":"#c59b86"):(other?"#5f6e8f":"#9d736e"),bg=["#e9d6b9","#e5e6d9","#e8d8df"][st];return '<svg viewBox="0 0 150 155" role="img" aria-label="'+styles[st]+'角色立绘"><rect width="150" height="155" rx="16" fill="'+bg+'"/><circle cx="113" cy="29" r="20" fill="#fff7e3" opacity=".65"/><path d="M0 122Q30 84 60 130T150 99V155H0" fill="#fff" opacity=".27"/>'+(st===0?'<path d="M13 100V26H40M13 40H41M137 100V26H110M137 40H109" fill="none" stroke="#aa8665" stroke-width="2"/>':st===1?'<path d="M12 111V53H30V111M121 111V42H137V111" stroke="#9eae9c" fill="none" stroke-width="2"/>':'<path d="M13 118V47Q29 21 45 47V118M106 118V47Q122 21 138 47V118" stroke="#af9299" fill="none" stroke-width="2"/>')+'<path d="M42 62Q36 25 75 25Q113 25 110 64L'+(g===0?'116 124H34':g===2?'109 99H41':'105 83H45')+'Z" fill="'+hair+'"/><path d="M25 155Q27 114 61 105L89 105Q123 113 125 155" fill="'+coat+'"/><path d="M64 91V108L75 117L86 108V91" fill="'+skin+'"/><ellipse cx="75" cy="64" rx="29" ry="37" fill="'+skin+'"/><path d="M45 59Q35 23 72 24Q111 20 107 60Q95 37 74 42Q60 51 45 59" fill="'+hair+'"/>'+(st===0?'<path d="M56 28Q57 6 76 9Q95 9 94 28" fill="'+hair+'"/><path d="M47 21H105" stroke="#c5a35f" stroke-width="3"/><circle cx="102" cy="21" r="4" fill="#e4c585"/>':'')+'<path d="M57 66Q61 63 66 66M84 66Q89 63 93 66" fill="none" stroke="#48373b" stroke-width="2" stroke-linecap="round"/><ellipse cx="59" cy="76" rx="5" ry="2" fill="#d69289" opacity=".55"/><ellipse cx="91" cy="76" rx="5" ry="2" fill="#d69289" opacity=".55"/><path d="M70 84Q75 88 80 84" stroke="#9c5c60" fill="none" stroke-width="1.8" stroke-linecap="round"/>'+(st===0?'<path d="M52 109L88 155M96 109L65 155" stroke="#f6e9d5" stroke-width="8"/><path d="M28 145H122" stroke="#e1c491" stroke-width="4"/>':st===1?'<path d="M60 106L75 123L90 106" stroke="#e9dbce" stroke-width="4" fill="none"/>':'<path d="M55 108L75 134L95 108M75 134V155" fill="none" stroke="#ede1d9" stroke-width="5"/>')+'</svg>'}
function character(gender=1,role=0,look=1,mood=""){
 const gg=[0,1,2].includes(+gender)?+gender:1,st=[0,1,2].includes(+look)?+look:1;
 const original=originalPortrait(st,gg,!!role);
 const start=original.indexOf('<path d="M42 62');
 const end=original.lastIndexOf("</svg>");
 if(start<0||end<=start)throw Error("Invalid original portrait");
 let figure=original.slice(start,end);
 if(mood==="low"||mood==="sad")figure=figure.replace('M70 84Q75 88 80 84','M70 87Q75 81 80 87').replace('M57 66Q61 63 66 66M84 66Q89 63 93 66','M57 65Q61 68 66 65M84 65Q89 68 93 65');
 return '<svg x="0" y="0" width="320" height="410" viewBox="15 0 120 155" preserveAspectRatio="xMidYMax meet" overflow="hidden">'+figure+'</svg>';
}
function portrait(g,r,look=1,mood=""){return '<svg class="inkface campus-romance cast36 original42" data-gender="'+(+g)+'" data-look="'+(+look)+'" data-mood="'+(mood==="high"?"high":mood==="low"?"low":"")+'" viewBox="0 0 320 410" aria-hidden="true">'+character(g,r,look,mood)+'</svg>'}
return {portrait,character,originalPortrait};
})();
