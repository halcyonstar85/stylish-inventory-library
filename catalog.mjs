export const tiers=[{name:'Small town',limit:6,stock:3,maxMagic:1,magic:1,price:150},{name:'Normal town',limit:12,stock:7,maxMagic:2,magic:3,price:750},{name:'Large town',limit:24,stock:15,maxMagic:3,magic:6,price:3000},{name:'Capital / metropolis',limit:50,stock:30,maxMagic:4,magic:12,price:100000}];
// Ordered rules: first matching category wins. Rules use metadata and names, never bundled book text.
const cat=(name,match)=>({name,match});
const rx=(pattern)=>i=>pattern.test(i.name);
const type=(...types)=>i=>types.includes(i.type);
const sub=(...types)=>i=>types.includes(i.sub);
const or=(...tests)=>i=>tests.some(t=>t(i));
const and=(...tests)=>i=>tests.every(t=>t(i));
const gear=type('loot','equipment','container','tool','consumable');
const potion=or(sub('potion'),rx(/\b(potion|elixir|philter)\b/i));
const scroll=or(sub('scroll'),rx(/\bscroll\b/i));
const armor=and(type('equipment'),or(sub('light','medium','heavy','shield'),rx(/\b(armor|mail|plate|shield|leather|hide)\b/i)));
const ranged=and(type('weapon'),or(sub('simpleR','martialR'),rx(/\b(bow|longbow|shortbow|crossbow|sling|blowgun)\b/i)));
const ammo=or(sub('ammo'),rx(/\b(arrows?|bolts?|bullets?|ammunition|quiver)\b/i));
const food=or(sub('food'),rx(/\b(rations?|bread|cheese|meat|fruit|meal|stew|wine|ale|beer|water|fish|honey|salt|tea|coffee)\b/i));
const tools=type('tool');
const poison=or(sub('poison'),rx(/\b(poison|venom|toxin)\b/i));
const magic=i=>i.rank>0||i.magical;
export const shops={
'General Goods':[cat('Lighting & camp supplies',rx(/\b(torch|lantern|oil|tinderbox|candle|bedroll|tent|blanket|mess kit)\b/i)),cat('Containers & packs',or(type('container'),rx(/\b(backpack|pouch|sack|chest|barrel|basket|bottle|flask|waterskin|case|bucket)\b/i))),cat('Food & provisions',food),cat('Adventuring gear',and(gear,rx(/\b(rope|chain|grappling hook|piton|hammer|crowbar|shovel|pole|ladder|mirror|soap|chalk|bell|lock|manacles|healer.s kit|climber.s kit|hunting trap|fishing tackle|iron spikes|block and tackle|ball bearings|caltrops|signal whistle|spyglass|hourglass|abacus)\b/i))),cat('Tools',tools)],
'Blacksmith':[cat('Shields',and(armor,rx(/shield/i))),cat('Metal armor',and(armor,i=>!['light'].includes(i.sub)&&!/hide|leather|padded/i.test(i.name))),cat('Smithing & hardware',rx(/smith|anvil|hammer|tongs|chain|crowbar|piton|iron|steel|nails|horseshoe/i))],
'Weaponsmith':[cat('Simple weapons',and(type('weapon'),sub('simpleM','simpleR'))),cat('Martial weapons',type('weapon')),cat('Ammunition',ammo)],
'Bowyer & Fletcher':[cat('Bows & crossbows',ranged),cat('Ammunition & accessories',ammo)],
'Alchemist':[cat('Potions',potion),cat('Poisons',poison),cat('Alchemical supplies',rx(/acid|alchemist|antitoxin|holy water|oil|tanglefoot|smokestick|reagent/i))],
'Herbalist':[cat('Healing supplies',rx(/heal|antitoxin|medicine|herbalism/i)),cat('Herbs & ingredients',rx(/herb|root|leaf|flower|mushroom|fungus|moss|seed|plant|bark/i))],
'Magic Shop':[cat('Rings',and(magic,or(sub('ring'),rx(/\bring\b/i)))),cat('Wands, rods & staves',and(magic,rx(/wand|rod|staff|stave/i))),cat('Wondrous items',and(magic,gear,i=>!potion(i)&&!scroll(i)&&!armor(i))),cat('Enchanted arms & armor',and(magic,or(type('weapon'),armor))),cat('Potions & scrolls',and(magic,or(potion,scroll)))],
'Scroll Merchant':[cat('Spell scrolls',scroll),cat('Writing & spell supplies',rx(/ink|parchment|paper|quill|spellbook|component pouch/i))],
'Jeweler':[cat('Gemstones',or(sub('gem'),rx(/gemstone|diamond|ruby|emerald|sapphire|opal|amethyst|quartz|topaz|pearl|garnet|jade|onyx|agate/i))),cat('Jewelry & precious metals',rx(/jeweler|jewellery|jewelry|necklace|bracelet|\bring\b|pendant|brooch|gold bar|silver bar/i))],
'Tailor':[cat('Clothes & robes',rx(/clothes|clothing|robe|cloak|dress|outfit|hat|gloves|boots|costume|shirt/i)),cat('Fabric & tools',rx(/weaver|tailor|cloth|silk|linen|wool|thread|needle/i))],
'Leatherworker':[cat('Leather armor',and(armor,rx(/leather|hide|padded/i))),cat('Leather goods',rx(/leather|hide|backpack|pouch|saddle|waterskin|quiver|belt/i))],
'Temple':[cat('Holy symbols & supplies',rx(/holy symbol|holy water|reliquary|amulet|incense|prayer|emblem/i)),cat('Healing supplies',rx(/potion of healing|healer.s kit|antitoxin/i))],
'Tavern':[cat('Food & drink',food)],'Inn':[cat('Meals & supplies',food),cat('Travel comforts',rx(/blanket|bedroll|soap|waterskin/i))],
'Stable':[cat('Mount equipment',rx(/saddle|barding|bit and bridle|saddlebags|feed|horseshoe/i)),cat('Transport',rx(/wagon|cart|carriage|sled|chariot/i))],
'Bookstore':[cat('Books & maps',rx(/book|map|atlas|tome|manual|journal/i)),cat('Writing supplies',rx(/ink|paper|parchment|quill|pen/i))],
'Trading Post':[cat('Trade goods',or(sub('trade'),rx(/grain|wheat|flour|salt|spice|silk|linen|wool|copper|iron|silver|gold|timber|fur|hide|livestock/i))),cat('Travel goods',rx(/rope|ration|backpack|bedroll|tent|lantern/i))],
'Black Market':[cat('Poisons',poison),cat('Infiltration gear',rx(/thieves. tools|disguise kit|forgery kit|lockpick|manacles|caltrops|smoke/i)),cat('Unusual wares',and(magic,gear))]
};
const ranks={'':0,none:0,common:1,uncommon:2,rare:3,veryrare:4,legendary:5,artifact:6};
export function normalize(d,source,priority=0){const s=d.system??{};const rarity=String(s.rarity??'').toLowerCase().replace(/[\s_-]/g,'');const props=s.properties;const magical=props?.has?.('mgc')||props?.includes?.('mgc')||props?.mgc===true;const price=typeof s.price==='number'?s.price:Number(s.price?.value);const unit=s.price?.denomination??'gp';return {uuid:d.uuid,name:d.name,type:d.type,sub:typeof s.type==='string'?s.type:s.type?.value??s.armor?.type??'',rank:ranks[rarity]??0,magical:!!magical,price:Number.isFinite(price)?price:null,gp:Number.isFinite(price)?price*({cp:.01,sp:.1,ep:.5,gp:1,pp:10}[unit]??1):null,unit,source,priority,img:d.img,edition:String(s.source?.rules??'')};}
export function generate(items,shop,tierIndex,options={}){const t=tiers[tierIndex], rules=shops[shop];if(!t||!rules)throw Error('Unknown preset');const buckets=rules.map(r=>({name:r.name,items:[]}));const seen=new Set();const shuffled=[...items].sort((a,b)=>b.priority-a.priority||Number(b.edition==='2014')-Number(a.edition==='2014')||a.name.localeCompare(b.name));for(const i of shuffled){if(!i.uuid||!i.name||!['weapon','equipment','consumable','tool','loot','container'].includes(i.type))continue;if(options.legacyOnly&&i.edition==='2024')continue;const k=i.name.toLowerCase().trim().replace(/\s+/g,' ');if(seen.has(k))continue;seen.add(k);const rank=i.rank|| (i.magical?1:0);if(rank>(options.legendary?5:options.maxMagic??t.maxMagic)||rank===6)continue;if(i.gp===null||i.gp<=0){if(!options.unpriced)continue;}if(!rank&&i.gp>t.price&&!options.noPriceCap)continue;const ix=rules.findIndex(r=>r.match(i));if(ix>=0)buckets[ix].items.push({...i,rank});}
const rnd=options.random??Math.random;const sample=(a,n)=>{a=[...a];for(let j=a.length-1;j>0;j--){const k=Math.floor(rnd()*(j+1));[a[j],a[k]]=[a[k],a[j]];}return a.slice(0,n);};let budget=options.magicCount??t.magic;return buckets.map(b=>{const basic=b.items.filter(i=>!i.rank), enchanted=b.items.filter(i=>i.rank);const chosen=sample(basic,t.limit);const extras=sample(enchanted,Math.min(budget,t.limit));budget-=extras.length;return {name:b.name,items:[...chosen,...extras].sort((a,b)=>a.name.localeCompare(b.name)).map(i=>({...i,stock:i.rank>=2?1:Math.max(1,Math.round(t.stock*(i.type==='consumable'||ammo(i)?2:1)*(0.5+rnd())))}))};}).filter(b=>b.items.length);}
