/* ============================================================
   Sakura Archive - script.js
   Works together with index.html.

   What this file does:
     1) IMG        - official artwork stored as local files in images/ (referenced by relative path)
     2) data       - the 6 classic anime shown in "Hall of Fame"
     3) card()     - builds one anime card from data
     4) load()     - fetches LIVE data from the AniList GraphQL API
                     (fetch -> JSON -> cards), with offline fallback
     5) event      - "Load / Next Batch" button calls load()
   ============================================================ */

/* ---- 1) Local images (stored in images/ folder, referenced by relative path) ---- */
const IMG = {
  bebop_p: "images/bebop_p.png",
  bebop_b: "images/bebop_b.jpg",
  naruto_p: "images/naruto_p.jpg",
  naruto_b: "images/naruto_b.jpg",
  ghibli_p: "images/ghibli_p.jpg",
  ghibli_b: "images/ghibli_b.jpg",
  fma_p: "images/fma_p.jpg",
  fma_b: "images/fma_b.jpg",
  sailor_p: "images/sailor_p.jpg",
  sailor_b: "images/sailor_b.jpg",
  db_p: "images/db_p.png",
  db_b: "images/db_b.jpg"
};


/* local fallback images (embedded) used if a live image fails */
const FALLBACK_POSTERS = [IMG.bebop_p, IMG.naruto_p, IMG.ghibli_p, IMG.fma_p, IMG.sailor_p, IMG.db_p];
const FALLBACK_BANNERS = [IMG.bebop_b, IMG.naruto_b, IMG.ghibli_b, IMG.fma_b, IMG.sailor_b, IMG.db_b];


/* ---- 2) The six classic anime (Hall of Fame) ---- */
const data=[
{t:"Cowboy Bebop",y:1998,s:86,g:["Action","Drama"],p:IMG.bebop_p,b:IMG.bebop_b,u:"https://anilist.co/anime/1",d:"A stylish space western about bounty hunters drifting through a galaxy of neon cities and lonely hearts."},
{t:"Naruto",y:2002,s:80,g:["Action","Adventure"],p:IMG.naruto_p,b:IMG.naruto_b,u:"https://anilist.co/anime/20",d:"An underdog ninja dreams of becoming Hokage while carrying a sealed fox within him."},
{t:"Spirited Away",y:2001,s:86,g:["Fantasy","Drama"],p:IMG.ghibli_p,b:IMG.ghibli_b,u:"https://anilist.co/anime/199",d:"A girl wanders into a world of spirits and works in a magical bathhouse to save her parents."},
{t:"Fullmetal Alchemist: Brotherhood",y:2009,s:90,g:["Action","Drama"],p:IMG.fma_p,b:IMG.fma_b,u:"https://anilist.co/anime/5114",d:"Two brothers chase the Philosopher's Stone after a failed alchemy ritual costs them everything."},
{t:"Sailor Moon",y:1992,s:76,g:["Fantasy","Action"],p:IMG.sailor_p,b:IMG.sailor_b,u:"https://anilist.co/anime/530",d:"A clumsy schoolgirl discovers she is a magical warrior sworn to protect love and justice."},
{t:"Dragon Ball",y:1986,s:78,g:["Action","Comedy"],p:IMG.db_p,b:IMG.db_b,u:"https://anilist.co/anime/223",d:"Goku's journey from a curious boy to a legendary fighter defined the shonen genre."}
];


/* ---- 3) Build a card (HTML from data) ---- */
function card(x,rank,i){
  const tags=(x.g||[]).slice(0,2).map(g=>'<span class="tag">'+g+'</span>').join("");
  const fbP=FALLBACK_POSTERS[(i||0)%6], fbB=FALLBACK_BANNERS[(i||0)%6];
  const bannerSrc=x.b||fbB, posterSrc=x.p||fbP;
  return '<article class="card">'+
    '<div style="position:relative"><img class="banner" src="'+bannerSrc+'" alt="'+x.t+' banner" loading="lazy" onerror="this.onerror=null;this.src=\''+fbB+'\'">'+(rank?'<span class="rank">#'+rank+'</span>':'')+'</div>'+
    '<div><img class="poster" src="'+posterSrc+'" alt="'+x.t+' poster" loading="lazy" onerror="this.onerror=null;this.src=\''+fbP+'\'"></div>'+
    '<div class="info">'+
      '<div class="m">'+(x.y||"")+' &middot; '+(x.s||"")+'%</div>'+
      '<h3>'+x.t+'</h3>'+
      '<p>'+(x.d||"A celebrated classic of anime history.")+'</p>'+
      '<div>'+tags+'</div>'+
      '<a href="'+x.u+'" target="_blank" rel="noopener">View details &rarr;</a>'+
    '</div>'+
  '</article>';
}
document.getElementById("hall").innerHTML=data.map(function(x,i){return card(x,null,i);}).join("");


/* ---- 4) LIVE DATA: AniList GraphQL API via fetch() ---- */
const API="https://graphql.anilist.co";
const Q="query($p:Int){Page(page:$p,perPage:6){media(type:ANIME,sort:SCORE_DESC){title{english romaji}coverImage{extraLarge large}bannerImage averageScore seasonYear genres siteUrl description(asHtml:false)}}}";
let pg=1;
const btn=document.getElementById("btn");
const statusEl=document.getElementById("status");
async function load(){
  btn.disabled=true; statusEl.textContent="Fetching from AniList API…";
  try{
    const res=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:Q,variables:{p:pg}})});
    if(!res.ok) throw new Error("HTTP "+res.status);
    const json=await res.json();
    if(json.errors) throw new Error(json.errors[0].message);
    const items=json.data.Page.media.map(function(m){
      return {
        t:m.title.english||m.title.romaji, y:m.seasonYear, s:m.averageScore,
        p:m.coverImage.extraLarge||m.coverImage.large, b:m.bannerImage,
        g:m.genres, u:m.siteUrl,
        d:m.description?m.description.replace(/<[^>]*>/g,"").slice(0,120)+"…":""
      };
    });
    document.getElementById("liveGrid").innerHTML=items.map(function(x,i){return card(x,(pg-1)*6+i+1,i);}).join("");
    statusEl.textContent="Loaded "+items.length+" titles from the live API (page "+pg+")";
    pg++;
  }catch(e){
    document.getElementById("liveGrid").innerHTML=data.map(function(x,i){return card(x,i+1,i);}).join("");
    statusEl.textContent="Network unavailable - showing local sample data";
  }finally{btn.disabled=false;}
}

/* ---- 5) Button click loads the next batch ---- */
btn.addEventListener("click",load);
load();
