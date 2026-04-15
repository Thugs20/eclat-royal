'use strict';
/* ÉCLAT ROYAL — script_bijoux.js */

/* ── PRODUCTS ── */
const PRODUCTS=[
  {id:1,cat:'fiancailles',nk:'p1.n',price:350000,old:null,badge:'new',img:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80',imgs:['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=85','https://images.unsplash.com/photo-1573408301185-9519f94f7a2e?w=600&q=85'],mat:'Or blanc 18k',stone:'Diamant 0.5ct',weight:'3.2g',guar:'Garantie à vie',dk:'descP1'},
  {id:2,cat:'mariage',nk:'p2.n',price:280000,old:null,badge:'hot',img:'https://images.unsplash.com/photo-1573408301185-9519f94f7a2e?w=500&q=80',imgs:['https://images.unsplash.com/photo-1573408301185-9519f94f7a2e?w=600&q=85'],mat:'Or jaune 18k',stone:'Pavage diamants',weight:'4.8g',guar:'Garantie à vie',dk:'descP2'},
  {id:3,cat:'chaines',nk:'p3.n',price:420000,old:null,badge:null,img:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',imgs:['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=85'],mat:'Or blanc 18k',stone:'Diamants 2ct',weight:'12g',guar:'Garantie à vie',dk:'descP3'},
  {id:4,cat:'bracelets',nk:'p4.n',price:221000,old:260000,badge:'promo',img:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80',imgs:['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=85'],mat:'Or jaune 18k',stone:'Diamants 0.8ct',weight:'8.5g',guar:'Garantie à vie',dk:'descP4'},
  {id:5,cat:'oreilles',nk:'p5.n',price:120000,old:null,badge:null,img:'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80',imgs:['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85'],mat:'Or blanc 18k',stone:'Saphirs naturels',weight:'2.1g',guar:'Garantie à vie',dk:'descP5'},
  {id:6,cat:'hommes',nk:'p6.n',price:280000,old:null,badge:null,img:'https://images.unsplash.com/photo-1576022162879-d9be9e7a2882?w=500&q=80',imgs:['https://images.unsplash.com/photo-1576022162879-d9be9e7a2882?w=600&q=85'],mat:'Or jaune 24k',stone:'Rubis taillé',weight:'18g',guar:'Garantie à vie',dk:'descP6'},
  {id:7,cat:'fiancailles',nk:'p7.n',price:480000,old:null,badge:'new',img:'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&q=80',imgs:['https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=85'],mat:'Or rose 18k',stone:'Diamant 1ct',weight:'3.8g',guar:'Garantie à vie',dk:'descP7'},
  {id:8,cat:'mariage',nk:'p8.n',price:195000,old:null,badge:null,img:'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=500&q=80',imgs:['https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=600&q=85'],mat:'Or blanc 18k',stone:'Sans pierre',weight:'3.5g',guar:'Garantie à vie',dk:'descP8'},
  {id:9,cat:'chaines',nk:'p9.n',price:185000,old:220000,badge:'promo',img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=80',imgs:['https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=85'],mat:'Or jaune 18k',stone:'Sans pierre',weight:'10g',guar:'Garantie à vie',dk:'descP9'},
  {id:10,cat:'bracelets',nk:'p10.n',price:160000,old:null,badge:null,img:'https://images.unsplash.com/photo-1573408301185-9519f94f7a2e?w=500&q=80',imgs:['https://images.unsplash.com/photo-1573408301185-9519f94f7a2e?w=600&q=85'],mat:'Or rose 18k',stone:'Emeraudes',weight:'6g',guar:'Garantie à vie',dk:'descP10'},
  {id:11,cat:'oreilles',nk:'p11.n',price:95000,old:null,badge:'hot',img:'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&q=80',imgs:['https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=85'],mat:'Or blanc 18k',stone:'Saphirs bleus',weight:'1.8g',guar:'Garantie à vie',dk:'descP11'},
  {id:12,cat:'hommes',nk:'p12.n',price:320000,old:380000,badge:'promo',img:'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&q=80',imgs:['https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=85'],mat:'Or jaune 24k',stone:'Onyx noir',weight:'22g',guar:'Garantie à vie',dk:'descP12'},
];

/* ── TRANSLATIONS ── */
const T={
fr:{
  'nav.home':'Accueil','nav.catalogue':'Catalogue','nav.about':'Maison','nav.craft':'Savoir-Faire','nav.testi':'Avis','nav.contact':'Contact','nav.portfolio':'Portfolio Dev',
  'hero.eye':'◆ Maison de Joaillerie depuis 1998','hero.t1':'L\'éternité','hero.t2':'se porte au doigt',
  'hero.sub':'Chaque bijou est une déclaration d\'amour ciselée dans l\'or — créé pour traverser les générations.',
  'hero.cta':'Explorer nos bijoux','hero.cta2':'Créer sur mesure',
  'hs1':'Bijoux créés','hs2':'Années d\'art','hs3':'Satisfaction',
  'hp1':'Or 18 carats','hp1s':'Diamants GIA','hp2':'Garantie vie','hp2s':'Poinçon officiel',
  'cat.lbl':'◆ Nos Catégories','cat.ttl':'Trouvez votre bijou idéal','cat.sub':'Naviguez par catégorie pour trouver exactement ce que vous cherchez.',
  'cat1.n':'Bagues de Fiançailles','cat1.d':'Solitaires, trilogy et pavage','cat1.c':'24 pièces',
  'cat2.n':'Bijoux de Mariage','cat2.d':'Alliances & ensembles nuptiaux','cat2.c':'18 pièces',
  'cat3.n':'Chaînes & Colliers','cat3.d':'Or, diamants & pierres précieuses','cat3.c':'31 pièces',
  'cat4.n':'Bracelets','cat4.d':'Joncs, tennis & chaînes','cat4.c':'22 pièces',
  'cat5.n':'Boucles d\'Oreilles','cat5.d':'Puces, créoles & pendants','cat5.c':'27 pièces',
  'cat6.n':'Collection Homme','cat6.d':'Chevalières, chaînes & bracelets','cat6.c':'15 pièces',
  'feat.lbl':'◆ Pièces d\'Exception','feat.ttl':'Nos coups de coeur','feat.all':'◆ Explorer tout le catalogue',
  'badge.new':'Nouveau','badge.hot':'Bestseller','badge.promo':'-15%',
  'btn.view':'Voir','btn.buy':'Acheter','btn.back':'Retour',
  'p1.n':'Solitaire Eternite','p1.p':'350 000 FCFA','p2.n':'Alliance Lumiere Duo','p2.p':'280 000 FCFA',
  'p3.n':'Riviere de Diamants','p3.p':'420 000 FCFA','p4.n':'Jonc Royal Diamants','p4.old':'260 000','p4.p':'221 000 FCFA',
  'p5.n':'Gouttes Saphir','p6.n':'Chevaliere Rubis','p7.n':'Solitaire Rose','p8.n':'Alliance Pure',
  'p9.n':'Chaine Forcjat','p10.n':'Bracelet Emeraude','p11.n':'Creoles Saphir','p12.n':'Chevaliere Onyx',
  'descP1':'Solitaire en or blanc 18 carats serti d\'un diamant 0,5ct certifie GIA. Un classique pour une demande inoubliable.',
  'descP2':'Alliance duo en or jaune 18 carats avec pavage de diamants. La promesse parfaite gravee dans l\'or.',
  'descP3':'Riviere en or blanc 18 carats avec 2ct de diamants. Eclat exceptionnel pour les grandes occasions.',
  'descP4':'Jonc en or jaune 18 carats avec diamants 0,8ct en pavage. Elegance et raffinement au poignet.',
  'descP5':'Boucles en or blanc 18 carats serties de saphirs naturels. Legerete et eclat pour chaque journee.',
  'descP6':'Chevaliere en or jaune 24 carats avec rubis central taille. Symbole de puissance et d\'authenticite.',
  'descP7':'Solitaire en or rose 18 carats avec diamant 1ct taille brillant. Pour les coeurs romantiques.',
  'descP8':'Alliance lisse en or blanc 18 carats, poli miroir. La simplicite a son summum d\'elegance.',
  'descP9':'Chaine maille forcjat en or jaune 18 carats. Solide, elegante, intemporelle.',
  'descP10':'Jonc en or rose 18 carats avec emeraudes naturelles. Une touche de couleur raffinee.',
  'descP11':'Creoles en or blanc 18 carats avec saphirs naturels bleus. Legerete et sophistication.',
  'descP12':'Chevaliere homme en or jaune 24 carats avec onyx noir central. Le summum du style masculin.',
  'about.lbl':'◆ Notre Maison','about.ttl':'26 ans d\'excellence joailliere',
  'about.q':'"L\'or est eternel. Nous lui donnons une ame."',
  'about.p1':'Fondee en 1998, Eclat Royal perpetue l\'art du bijou fin avec passion. Chaque piece est concue et realisee a la main par nos maitres joailliers.',
  'about.p2':'Nous ne vendons pas de simples bijoux — nous creons des heritages destines a traverser les generations.',
  'about.cta':'Visiter notre atelier',
  'av1':'Diamants certifies','av2':'Or 18 & 24 carats','av3':'Artisanat d\'art','av4':'Sur mesure',
  'sf.lbl':'◆ Notre Savoir-Faire','sf.ttl':'De l\'or brut au bijou eternel',
  'sf1.t':'Design','sf1.d':'Votre vision prend forme avec nos joailliers experts.',
  'sf2.t':'Fonte','sf2.d':'L\'or pur est fondu et mis en forme par nos maitres orfevres.',
  'sf3.t':'Sertissage','sf3.d':'Chaque diamant est serti a la main avec precision absolue.',
  'sf4.t':'Finition','sf4.d':'Polissage, controle qualite et poinconnage. Pret pour l\'eternite.',
  'testi.lbl':'◆ Ils Nous Font Confiance','testi.ttl':'Histoires d\'amour gravees dans l\'or',
  't1.tx':'"La bague de fiancailles est a couper le souffle. Eclat Royal a transforme ma demande en magie pure."','t1.s':'Client depuis 3 ans',
  't2.tx':'"Nos alliances sur mesure sont parfaites. La gravure, la finition… Exactement ce que nous voulions."','t2.s':'Maries en 2023',
  't3.tx':'"Le collier riviere est une merveille. Chaque diamant brille d\'une clarte incroyable."','t3.s':'Cliente fidele',
  't4.tx':'"La chevaliere avec mes initiales est un chef-d\'oeuvre. L\'equipe m\'a conseille avec excellence."','t4.s':'Client depuis 5 ans',
  't5.tx':'"Leur atelier est une institution. La qualite est irreprochable. Je reviendrai toujours."','t5.s':'Cliente depuis 2 ans',
  'promo.t':'Offre Exclusive','promo.s':'Gravure offerte sur toute alliance avec le code ECLAT2025','promo.c':'J\'en profite',
  'con.lbl':'◆ Contactez-Nous','con.ttl':'Creons votre bijou ensemble',
  'ci.a':'Adresse','ci.p':'Tel / WhatsApp','ci.e':'Email','ci.h':'Horaires','ci.h1':'Lun-Sam : 9h - 19h','ci.h2':'Sur RDV le dimanche',
  'f.nm':'Prenom & Nom','f.em':'Email','f.ph':'Telephone','f.it':'Type de bijou','f.sel':'-- Choisir --','f.ms':'Message','f.mp':'Decrivez votre bijou ideal...','f.sb':'Envoyer ma demande','f.ok':'Merci ! Notre joaillier vous contacte sous 24h.',
  'dev.badge':'◆ PROJET PORTFOLIO','dev.ttl':'Realise par','dev.role':'Développeur Web Full-stack',
  'dev.desc':'Ce site multi-pages a ete concu dans le cadre d\'un projet portfolio — HTML5, CSS3, JavaScript vanilla, 6 langues, KKiaPay Sandbox et mode clair/sombre.',
  'dev.port':'Portfolio','dev.notice':'Ce site est un projet de demonstration portfolio. Les prix et informations sont fictifs. KKiaPay Sandbox ne debite aucun montant reel.',
  'foot.tg':'L\'art de la joaillerie fine depuis 1998.','foot.port':'Projet Portfolio - Demonstration',
  'foot.c1':'Collections','foot.c2':'Maison','foot.c3':'Infos',
  'foot.cgv':'CGV','foot.priv':'Confidentialite','foot.cert':'Certifications',
  'foot.rights':'Tous droits reserves','foot.made':'Projet Portfolio - Developpe avec amour',
  'cat.page.ttl':'Notre Catalogue','cat.page.sub':'Decouvrez toutes nos pieces filtrees par categorie.',
  'fcat.all':'Tout voir','sort.lbl':'Trier par','sort.def':'Par defaut','sort.pa':'Prix croissant','sort.pd':'Prix decroissant','sort.nm':'Nom A-Z',
  'cat.none':'Aucun bijou dans cette categorie.','port.see':'Voir les details',
  'det.stock':'En stock','det.mat':'Matiere','det.stone':'Pierre','det.weight':'Poids','det.guar':'Garantie',
  'btn.buynow':'Acheter maintenant - Payer','det.guar2':'Garantie a vie - Livraison securisee - Poincon officiel',
  'dlv.city':'Ville / Quartier','dlv.addr':'Adresse complete',
  'pay.ttl':'Finaliser votre commande','pay.how':'Comment souhaitez-vous recevoir votre bijou ?',
  'pay.pickup':'Payer & Venir chercher','pay.pickup.s':'Retirez en boutique sous 24h',
  'pay.delivery':'Payer & Se faire livrer','pay.delivery.s':'Livraison securisee 2-5 jours',
  'pay.addr.ttl':'Adresse de livraison','btn.pay':'Proceder au paiement',
  'kkia.phone':'Numero de telephone','kkia.hint':'Mode Sandbox - tout numero fonctionne',
  'kkia.confirm':'Confirmer le paiement',
  'kkia.card.num':'Numero de carte (test)','kkia.card.exp':'Expiration',
  'kkia.card.name':'Nom sur la carte','kkia.card.hint':'Donnees fictives - aucun debit reel',
  'kkia.ssl':'Paiement securise - KKiaPay Sandbox',
  'pay.proc':'Traitement en cours...','pay.proc.s':'Ne fermez pas cette fenetre',
  'pay.ok.ttl':'Paiement Confirme !','pay.ok.msg':'Votre commande a ete enregistree.',
  'pay.ok.cont':'Continuer mes achats','pay.ok.home':'Retour a l\'accueil',
  'pay.ok.note':'Demonstration portfolio - Aucune transaction reelle.',
},
en:{
  'nav.home':'Home','nav.catalogue':'Catalogue','nav.about':'House','nav.craft':'Craftsmanship','nav.testi':'Reviews','nav.contact':'Contact','nav.portfolio':'Dev Portfolio',
  'hero.eye':'Fine Jewellery House since 1998','hero.t1':'Eternity','hero.t2':'worn on your finger',
  'hero.sub':'Every jewel is a declaration of love chiseled in gold — crafted to last through generations.',
  'hero.cta':'Explore our jewels','hero.cta2':'Create custom',
  'hs1':'Jewels created','hs2':'Years of art','hs3':'Satisfaction',
  'hp1':'18-carat gold','hp1s':'GIA diamonds','hp2':'Lifetime warranty','hp2s':'Official hallmark',
  'cat.lbl':'Our Categories','cat.ttl':'Find your perfect jewel','cat.sub':'Browse by category to find exactly what you are looking for.',
  'cat1.n':'Engagement Rings','cat1.d':'Solitaires, trilogy & pave','cat1.c':'24 pieces',
  'cat2.n':'Wedding Jewellery','cat2.d':'Bands & bridal sets','cat2.c':'18 pieces',
  'cat3.n':'Chains & Necklaces','cat3.d':'Gold, diamonds & gems','cat3.c':'31 pieces',
  'cat4.n':'Bracelets','cat4.d':'Bangles, tennis & chains','cat4.c':'22 pieces',
  'cat5.n':'Earrings','cat5.d':'Studs, hoops & drops','cat5.c':'27 pieces',
  'cat6.n':'Men\'s Collection','cat6.d':'Signets, chains & bracelets','cat6.c':'15 pieces',
  'feat.lbl':'Exceptional Pieces','feat.ttl':'Our favourites','feat.all':'Explore the full catalogue',
  'badge.new':'New','badge.hot':'Bestseller','badge.promo':'-15%',
  'btn.view':'View','btn.buy':'Buy','btn.back':'Back',
  'p1.n':'Eternity Solitaire','p1.p':'350,000 FCFA','p2.n':'Lumiere Duo Band','p2.p':'280,000 FCFA',
  'p3.n':'Diamond River','p3.p':'420,000 FCFA','p4.n':'Royal Diamond Bangle','p4.old':'260,000','p4.p':'221,000 FCFA',
  'p5.n':'Sapphire Drops','p6.n':'Ruby Signet','p7.n':'Rose Solitaire','p8.n':'Pure Band',
  'p9.n':'Anchor Chain','p10.n':'Emerald Bracelet','p11.n':'Sapphire Hoops','p12.n':'Onyx Signet',
  'descP1':'White gold 18k solitaire with 0.5ct GIA diamond. A timeless classic for an unforgettable proposal.',
  'descP2':'Yellow gold 18k duo band with full diamond pave. The perfect promise engraved in gold.',
  'descP3':'White gold 18k necklace with 2ct diamonds. Exceptional brilliance for grand occasions.',
  'descP4':'Yellow gold 18k bangle with 0.8ct pave diamonds. Elegance and refinement on your wrist.',
  'descP5':'White gold 18k earrings with natural sapphires. Lightness and brilliance every day.',
  'descP6':'24k yellow gold signet with central cut ruby. A symbol of power and authenticity.',
  'descP7':'Rose gold 18k solitaire with 1ct brilliant diamond. For romantic hearts.',
  'descP8':'Smooth white gold 18k band, mirror polished. Simplicity at its most elegant.',
  'descP9':'Yellow gold 18k anchor chain. Solid, elegant, timeless.',
  'descP10':'Rose gold 18k bangle with natural emeralds. A refined touch of colour.',
  'descP11':'White gold 18k hoops with natural blue sapphires. Lightness and sophistication.',
  'descP12':'24k yellow gold mens signet with black onyx. The ultimate in masculine style.',
  'about.lbl':'Our House','about.ttl':'26 years of jewellery excellence',
  'about.q':'"Gold is eternal. We give it a soul."',
  'about.p1':'Founded in 1998, Eclat Royal perpetuates the art of fine jewellery with passion. Every piece is hand-crafted by our master jewellers.',
  'about.p2':'We do not sell simple jewels — we create heirlooms meant to cross generations.',
  'about.cta':'Visit our workshop',
  'av1':'Certified diamonds','av2':'18 & 24 carat gold','av3':'Artisan craft','av4':'Custom made',
  'sf.lbl':'Our Craftsmanship','sf.ttl':'From raw gold to eternal jewel',
  'sf1.t':'Design','sf1.d':'Your vision takes shape with our expert jewellery designers.',
  'sf2.t':'Casting','sf2.d':'Pure gold is melted and shaped by our master goldsmiths.',
  'sf3.t':'Stone Setting','sf3.d':'Every diamond is hand-set with absolute precision.',
  'sf4.t':'Finishing','sf4.d':'Polishing, quality control and hallmarking. Ready for eternity.',
  'testi.lbl':'They Trust Us','testi.ttl':'Love stories engraved in gold',
  't1.tx':'"The engagement ring is breathtaking. Eclat Royal turned my proposal into pure magic."','t1.s':'Client for 3 years',
  't2.tx':'"Our custom bands are perfect. The engraving, the finish... Exactly what we wanted."','t2.s':'Married in 2023',
  't3.tx':'"The diamond necklace is a wonder. Each diamond shines with incredible clarity."','t3.s':'Loyal client',
  't4.tx':'"My custom signet ring is a masterpiece. The team advised me with excellence."','t4.s':'Client for 5 years',
  't5.tx':'"Their workshop is an institution. The quality is flawless. I will always return."','t5.s':'Client for 2 years',
  'promo.t':'Exclusive Offer','promo.s':'Free engraving on any band with code ECLAT2025','promo.c':'Claim offer',
  'con.lbl':'Contact Us','con.ttl':'Let us create your jewel together',
  'ci.a':'Address','ci.p':'Phone / WhatsApp','ci.e':'Email','ci.h':'Hours','ci.h1':'Mon-Sat: 9 AM - 7 PM','ci.h2':'By appointment on Sundays',
  'f.nm':'First & Last Name','f.em':'Email','f.ph':'Phone','f.it':'Type of jewel','f.sel':'-- Select --','f.ms':'Message','f.mp':'Describe your ideal jewel...','f.sb':'Send my request','f.ok':'Thank you! Our jeweller will contact you within 24h.',
  'dev.badge':'PORTFOLIO PROJECT','dev.ttl':'Created by','dev.role':'Full-stack Web Developer',
  'dev.desc':'This multi-page site was built as a portfolio project — HTML5, CSS3, JavaScript, 6 languages, KKiaPay Sandbox and dark/light mode.',
  'dev.port':'Portfolio','dev.notice':'This is a portfolio demo. Prices and info are fictional. KKiaPay Sandbox charges nothing.',
  'foot.tg':'The art of fine jewellery since 1998.','foot.port':'Portfolio Project - Demo',
  'foot.c1':'Collections','foot.c2':'House','foot.c3':'Info',
  'foot.cgv':'Terms','foot.priv':'Privacy','foot.cert':'Certifications',
  'foot.rights':'All rights reserved','foot.made':'Portfolio Project - Made with love',
  'cat.page.ttl':'Our Catalogue','cat.page.sub':'Discover all our pieces filtered by category.',
  'fcat.all':'All','sort.lbl':'Sort by','sort.def':'Default','sort.pa':'Price low-high','sort.pd':'Price high-low','sort.nm':'Name A-Z',
  'cat.none':'No jewels in this category.','port.see':'See details',
  'det.stock':'In stock','det.mat':'Material','det.stone':'Stone','det.weight':'Weight','det.guar':'Warranty',
  'btn.buynow':'Buy now - Pay','det.guar2':'Lifetime warranty - Secure delivery - Official hallmark',
  'dlv.city':'City / Area','dlv.addr':'Full address',
  'pay.ttl':'Complete your order','pay.how':'How would you like to receive your jewel?',
  'pay.pickup':'Pay & Pick up','pay.pickup.s':'Collect in store within 24h',
  'pay.delivery':'Pay & Get delivered','pay.delivery.s':'Secure delivery 2-5 days',
  'pay.addr.ttl':'Delivery address','btn.pay':'Proceed to payment',
  'kkia.phone':'Phone number','kkia.hint':'Sandbox mode - any number works',
  'kkia.confirm':'Confirm payment',
  'kkia.card.num':'Card number (test)','kkia.card.exp':'Expiry',
  'kkia.card.name':'Name on card','kkia.card.hint':'Fictional data - no real charge',
  'kkia.ssl':'Secure payment - KKiaPay Sandbox',
  'pay.proc':'Processing...','pay.proc.s':'Do not close this window',
  'pay.ok.ttl':'Payment Confirmed!','pay.ok.msg':'Your order has been successfully registered.',
  'pay.ok.cont':'Continue shopping','pay.ok.home':'Back to home',
  'pay.ok.note':'Portfolio demo - No real transaction has occurred.',
},
yo:{
  'nav.home':'Ìpele Àkọ́kọ́','nav.catalogue':'Àkójọ','nav.about':'Ilé Wa','nav.craft':'Ọgbọ́n','nav.testi':'Ìyìn','nav.contact':'Ìkànsí','nav.portfolio':'Portfolio',
  'hero.eye':'Ilé Àgbàdo Wúrà láti 1998','hero.t1':'Àkókò àìnípẹ̀kun','hero.t2':'wọ̀ ní ìkà ọwọ́',
  'hero.sub':'Ẹ̀gbẹ́ọ̀nà kọ̀ọ̀kan jẹ́ ìkéde ìfẹ́ nínú wúrà — a ṣẹ̀dá rẹ fún àkókò àìnípẹ̀kun.',
  'hero.cta':'Ṣàwárí àwọn ẹ̀gbẹ́ọ̀nà','hero.cta2':'Ṣẹ̀dá pàtàkì',
  'hs1':'Àwọn ẹ̀gbẹ́ọ̀nà','hs2':'Ọdún iṣẹ́-ọnà','hs3':'Ìtẹ́lọrùn',
  'hp1':'Wúrà 18 karat','hp1s':'Dáyámọ́ndì GIA','hp2':'Ìdánilójú ìgbéradì','hp2s':'Àmì ìfọwọ́sí',
  'cat1.n':'Òrùka Ìgbéyàwó','cat2.n':'Ẹ̀gbẹ́ọ̀nà Ìgbéyàwó','cat3.n':'Ẹgba ọrùn','cat4.n':'Àwọn Ẹgba','cat5.n':'Ohun-ọ̀ṣọ̀ Etí','cat6.n':'Àkójọpọ̀ Ọkùnrin',
  'feat.lbl':'Àwọn Ẹ̀gbẹ́ọ̀nà Àgbàdo','feat.ttl':'Àwọn tí a fẹ́','feat.all':'Ṣàwárí gbogbo àwọn ẹ̀gbẹ́ọ̀nà',
  'badge.new':'Tuntun','badge.hot':'Tí a tà jùlọ','badge.promo':'-15%',
  'btn.view':'Wò ó','btn.buy':'Ra','btn.back':'Padà',
  'p1.n':'Solitaire Àìnípẹ̀kun','p2.n':'Orí Ìmọ́lẹ̀ Duo','p3.n':'Odò Dáyámọ́ndì','p4.n':'Jonc Ọba',
  'p5.n':'Gouttes Saphir','p6.n':'Chevalière Rubis','p7.n':'Solitaire Rose','p8.n':'Alliance Pure',
  'p9.n':'Ẹgba ọrùn Forçat','p10.n':'Ẹgba Émeraude','p11.n':'Créoles Saphir','p12.n':'Chevalière Onyx',
  'descP1':'Solitaire nínú wúrà funfun 18 karat pẹ̀lú dáyámọ́ndì 0.5ct GIA. Ìpinnu tó wúni lórí.',
  'descP2':'Orí ìgbéyàwó duo nínú wúrà ofeefee 18 karat pẹ̀lú àwọn dáyámọ́ndì. Ìlérí tó wúni nínú wúrà.',
  'descP3':'Ẹgba ọrùn nínú wúrà funfun 18 karat pẹ̀lú 2ct dáyámọ́ndì. Ìmọ́lẹ̀ àgbáyé fún àwọn àkókò pàtàkì.',
  'descP4':'Jonc nínú wúrà ofeefee 18 karat pẹ̀lú 0.8ct dáyámọ́ndì. Ẹwà ní ọwọ́ rẹ.',
  'descP5':'Àwọn ìdènà etí nínú wúrà funfun 18 karat pẹ̀lú saphirs àdáyébá. Ẹwà ojoojúmọ́.',
  'descP6':'Chevalière nínú wúrà ofeefee 24 karat pẹ̀lú rubis. Ìgbéraga ati agbára.',
  'descP7':'Solitaire nínú wúrà pupa 18 karat pẹ̀lú dáyámọ́ndì 1ct. Fún àwọn ọkàn ìfẹ́.',
  'descP8':'Orí ìgbéyàwó dídán nínú wúrà funfun 18 karat. Ìrọrùn tó wúni.',
  'descP9':'Ẹgba ọrùn nínú wúrà ofeefee 18 karat. Pòpópò, ẹwà, àìnípẹ̀kun.',
  'descP10':'Jonc nínú wúrà pupa 18 karat pẹ̀lú émeraudes àdáyébá. Àwọ̀ tó gbajúmọ̀.',
  'descP11':'Créoles nínú wúrà funfun 18 karat pẹ̀lú saphirs bulu àdáyébá.',
  'descP12':'Chevalière ọkùnrin nínú wúrà ofeefee 24 karat pẹ̀lú onyx dúdú.',
  'about.lbl':'Ilé Wa','about.ttl':'Ọdún 26 ti ìmọ̀ joaillerie',
  'about.q':'"Wúrà jẹ́ àìnípẹ̀kun. A fún un ní ọkàn."',
  'about.p1':'Tí a dá ní 1998, Eclat Royal ṣọ́ ọnà iṣẹ́-ọnà ẹ̀gbẹ́ọ̀nà pẹ̀lú ìfẹ́. Ẹ̀gbẹ́ọ̀nà kọ̀ọ̀kan jẹ́ ẹlẹ́ṣẹ̀.',
  'about.p2':'A kò tà àwọn ẹ̀gbẹ́ọ̀nà lasan — a ṣẹ̀dá àwọn ohun-ọlá.',
  'about.cta':'Ṣèbẹ̀wò ilé-iṣẹ́ wa',
  'av1':'Àwọn dáyámọ́ndì tí a fọwọ́sí','av2':'Wúrà 18 & 24 karat','av3':'Iṣẹ́-ọnà àṣà','av4':'Pàtàkì',
  'sf.lbl':'Ọgbọ́n Ọwọ́ Wa','sf.ttl':'Láti wúrà pátápátá sí ẹ̀gbẹ́ọ̀nà àìnípẹ̀kun',
  'sf1.t':'Ìpèsè','sf1.d':'Ojú ìwòye rẹ gba ìrísí pẹ̀lú àwọn joailliers wa.',
  'sf2.t':'Ìdáwọlé','sf2.d':'Wúrà mímọ́ ti yo nípasẹ̀ àwọn ọ̀gbẹ́ni orfèvres wa.',
  'sf3.t':'Ìgbégbọ́n Okuta','sf3.d':'Dáyámọ́ndì kọ̀ọ̀kan ti gbin ọwọ́ pẹ̀lú ìpéye giga.',
  'sf4.t':'Ìparí','sf4.d':'Fínfín, ìṣàyẹ̀wò àti àmì. Ẹ̀gbẹ́ọ̀nà rẹ ti ṣetán.',
  'testi.lbl':'Wọn Gbẹ́kẹ̀lé Wa','testi.ttl':'Àwọn ìtàn ìfẹ́ tí a gbẹ́ nínú wúrà',
  't1.tx':'"Òrùka ìgbéyàwó náà jẹ́ àkàbí. Eclat Royal yí ìgbéyàwó mi padà sí ìyanu gidi."','t1.s':'Oníbàárà fún ọdún 3',
  't2.tx':'"Àwọn orí ìgbéyàwó pàtàkì wa jẹ́ pípéye. Àkọsílẹ̀ inu, ìpari didan… Gangan ohun tí a fẹ́."','t2.s':'Tí a ṣe ìgbéyàwó ní 2023',
  't3.tx':'"Ẹgba ọrùn dáyámọ́ndì jẹ́ ìyanu. Dáyámọ́ndì kọ̀ọ̀kan tan pẹ̀lú ìmọ́lẹ̀ àgbáyé."','t3.s':'Oníbàárà olùgbọ́kànsí',
  't4.tx':'"Chevalière pàtàkì pẹ̀lú àwọn ìpinnu mi jẹ́ iṣẹ́-ọnà. Ẹgbẹ́ wa ìmọ̀ mi pẹ̀lú ọjọgbọ́n."','t4.s':'Oníbàárà fún ọdún 5',
  't5.tx':'"Ilé-iṣẹ́ wọn jẹ́ àṣeyọrí. Ìpéye jẹ́ àìpéye. Emi yóò máa padà sí Eclat Royal."','t5.s':'Oníbàárà fún ọdún 2',
  'promo.t':'Ìfunni Àkàbí','promo.s':'Àkọsílẹ̀ ọfẹ lórí gbogbo orí ìgbéyàwó pẹ̀lú kóòdù ECLAT2025','promo.c':'Gba rẹ',
  'con.lbl':'Kan sí Wa','con.ttl':'Jẹ́ ká ṣẹ̀dá ẹ̀gbẹ́ọ̀nà rẹ papọ̀',
  'ci.a':'Àdírẹ́sì','ci.p':'Fónu / WhatsApp','ci.e':'Ímeèlì','ci.h':'Àkókò','ci.h1':'Ẹtì-Àbámẹ́ta: 9h-19h','ci.h2':'Pẹ̀lú ìpinnu ní Ọjọ́ Àìkú',
  'f.nm':'Orúkọ','f.em':'Ímeèlì','f.ph':'Fónu','f.it':'Irú ẹ̀gbẹ́ọ̀nà','f.sel':'-- Yan --','f.ms':'Ìfiránṣẹ́','f.mp':'Ṣapejuwe ẹ̀gbẹ́ọ̀nà tí o fẹ́...','f.sb':'Rán ìbéèrè mi','f.ok':'Ẹ ṣeun! Joaillier wa yóò kan sí ẹ.',
  'dev.badge':'IṢẸ́ PORTFOLIO','dev.ttl':'Tí a ṣe nípasẹ̀','dev.role':'Olùgbéjáde Wẹ́ẹ̀bù',
  'dev.desc':'Ojú-ọ̀nà yìí jẹ́ iṣẹ́ portfolio tó fi hàn ọgbọ́n HTML5, CSS3 àti JavaScript — 6 èdè, KKiaPay.',
  'dev.port':'Portfolio','dev.notice':'Afihàn portfolio. Kò sí sanwó gidi.',
  'foot.tg':'Iṣẹ́-ọnà ẹ̀gbẹ́ọ̀nà mímọ́ láti 1998.','foot.port':'Iṣẹ́ Portfolio',
  'foot.c1':'Àwọn Àkójọpọ̀','foot.c2':'Ilé','foot.c3':'Ìsọfúnni',
  'foot.cgv':'CGV','foot.priv':'Àṣírí','foot.cert':'Ìfọwọ́sí',
  'foot.rights':'Gbogbo ẹ̀tọ́ wà fún wa','foot.made':'Iṣẹ́ Portfolio - Pẹ̀lú ìfẹ́',
  'cat.page.ttl':'Àkójọ Wa','cat.page.sub':'Ṣàwárí gbogbo àwọn ẹ̀gbẹ́ọ̀nà wa.',
  'fcat.all':'Gbogbo','sort.lbl':'Pò nípasẹ̀','sort.def':'Àdánwò','sort.pa':'Owó ↑','sort.pd':'Owó ↓','sort.nm':'Orúkọ A-Z',
  'cat.none':'Kò sí ẹ̀gbẹ́ọ̀nà nínú ẹ̀ka yìí.','port.see':'Wo àlàyé',
  'det.stock':'Wà','det.mat':'Ohun elo','det.stone':'Okuta','det.weight':'Iwọn','det.guar':'Ìdánilójú',
  'btn.buynow':'Ra báyìí - Sanwó','det.guar2':'Ìdánilójú ìgbéradì - Ìfiránṣẹ́ aláàbò',
  'dlv.city':'Ìlú / Àdúgbò','dlv.addr':'Àdírẹ́sì pípé',
  'pay.ttl':'Pari àṣẹ rẹ','pay.how':'Báwo ni o fẹ́ gba ẹ̀gbẹ́ọ̀nà rẹ?',
  'pay.pickup':'Sanwó & Wá gbà','pay.pickup.s':'Gbà nínú ilé-itajà láàárín ọjọ́ 24',
  'pay.delivery':'Sanwó & Jẹ ká rán','pay.delivery.s':'Ìfiránṣẹ́ aláàbò ọjọ́ 2-5',
  'pay.addr.ttl':'Àdírẹ́sì ìfiránṣẹ́','btn.pay':'Lọ sí sanwó',
  'kkia.phone':'Nọ́mbà fónu','kkia.hint':'Sandbox - nọ́mbà eyikeyi fẹ́',
  'kkia.confirm':'Jẹ́rìísí sanwó',
  'kkia.card.num':'Nọ́mbà káàdì (test)','kkia.card.exp':'Ìparí',
  'kkia.card.name':'Orúkọ lórí káàdì','kkia.card.hint':'Àwọn ìsọfúnni ìrọ̀ - kò sí ìdánwò gidi',
  'kkia.ssl':'Sanwó aláàbò KKiaPay Sandbox',
  'pay.proc':'N ṣe àṣẹ...','pay.proc.s':'Má pa fèrèsé yìí',
  'pay.ok.ttl':'Sanwó Ti Jẹrìísí!','pay.ok.msg':'Àṣẹ rẹ ti gbasilẹ.',
  'pay.ok.cont':'Tẹsiwaju ràǹwó','pay.ok.home':'Padà sí ìpele àkọ́kọ́',
  'pay.ok.note':'Afihàn portfolio - Kò sí sanwó gidi.',
},
gn:{
  'nav.home':'Agbogbo','nav.catalogue':'Ajo Gbogbo','nav.about':'Xo Miton','nav.craft':'Gbenu Alo','nav.testi':'Nu ko','nav.contact':'Bla mi','nav.portfolio':'Portfolio',
  'hero.eye':'Xo Wexo Sin Zinc le sin 1998','hero.t1':'Hwenu e na nyi jo de','hero.t2':'won do detomi me',
  'hero.sub':'Wexo dokpo dokpo nyi xo do zin me — e blo bo na no do xwe xwe me.',
  'hero.cta':'Mo wexo miton le','hero.cta2':'Blo nupataki',
  'hs1':'Wexo e e blo','hs2':'Xwe nuwiwa','hs3':'Nyona je',
  'hp1':'Zinc 18 karat','hp1s':'Diamant GIA','hp2':'Nuno to gbe','hp2s':'Ami ifowosi',
  'cat1.n':'Ori Agbo gbo no','cat2.n':'Wexo Agbo gbo no','cat3.n':'Egba odо','cat4.n':'Awon Egba','cat5.n':'Nudeti nu Eti','cat6.n':'Ajo Asu le',
  'feat.lbl':'Wexo e je ji','feat.ttl':'Awon e mi yi','feat.all':'Mo wexo le bi',
  'badge.new':'Yoyo','badge.hot':'Ton jeje','badge.promo':'-15%',
  'btn.view':'Mo','btn.buy':'Xo','btn.back':'Kpon wa',
  'p1.n':'Solitaire e na nyi','p2.n':'Ori Imole Duo','p3.n':'Odo Diamant','p4.n':'Jonc Oba',
  'p5.n':'Gouttes Saphir','p6.n':'Chevaliere Rubis','p7.n':'Solitaire Rose','p8.n':'Alliance Pure',
  'p9.n':'Egba odo Forcjat','p10.n':'Egba Emeraude','p11.n':'Creoles Saphir','p12.n':'Chevaliere Onyx',
  'descP1':'Solitaire do zinc 18 karat me kpo diamant 0.5ct GIA. Nujlojlowu nu agbo gbo no.',
  'descP2':'Ori igbeyawo duo do zinc wiwi 18 karat me kpo awon diamant.',
  'descP3':'Egba odo do zinc 18 karat me kpo 2ct diamant. Imole agbaye nu hwenu pataki.',
  'descP4':'Jonc do zinc wiwi 18 karat me kpo 0.5ct diamant. Ewa do alo ji.',
  'descP5':'Awon idena eti do zinc 18 karat me kpo saphirs adayeba.',
  'descP6':'Chevaliere do zinc wiwi 24 karat me kpo rubis. Igberaga kpo agbara.',
  'descP7':'Solitaire do zinc pupa 18 karat me kpo diamant 1ct.',
  'descP8':'Ori igbeyawo didan do zinc 18 karat me.',
  'descP9':'Egba odo do zinc wiwi 18 karat me.',
  'descP10':'Jonc do zinc pupa 18 karat me kpo emeraudes adayeba.',
  'descP11':'Creoles do zinc 18 karat me kpo saphirs bulu adayeba.',
  'descP12':'Chevaliere asu do zinc wiwi 24 karat me kpo onyx dudo.',
  'about.lbl':'Xo Miton','about.ttl':'Xwe 26 nu nuwiwa joaillerie ton',
  'about.q':'"Zinc do de de. Mi na we dexixo."',
  'about.p1':'E blo ni 1998, Eclat Royal no ada iṣẹ-ọna wexo sin zinc le do ayi me.',
  'about.p2':'Mi na wexo lasan a — mi blo awon ohun-ola.',
  'about.cta':'Yi ko ile-isẹ miton',
  'av1':'Diamant e e fowosi','av2':'Zinc 18 & 24 karat','av3':'Ise-ona ada','av4':'Pataki',
  'sf.lbl':'Gbenu Alo Miton','sf.ttl':'Sin zinc gbogbo kaka de wexo e na nyi',
  'sf1.t':'Ipese','sf1.d':'Oju iwoye towe don irisi kpo designers joailliers miton le.',
  'sf2.t':'Idawole','sf2.d':'Zinc mimo ya kpo ipese nipase orfevres miton le.',
  'sf3.t':'Igbegbon Okuta','sf3.d':'Diamant dokpo dokpo gbin alo kpo ipeye giga.',
  'sf4.t':'Ipari','sf4.d':'Finfin, nukponkpon kpo ami. Wexo towe setanu.',
  'testi.lbl':'Ye Gbeklede Mi','testi.ttl':'Awon itan ife e e gbe do zinc me',
  't1.tx':'"Ori agbo gbo no o nyi numeyε. Olufε ce bεrε do nu ti ewa rego bo wa. Eclat Royal yi igbeyawo ce pada si iyanu."','t1.s':'Onibaara fun xwe 3',
  't2.tx':'"Awon ori pataki miton le nyi pepεye. Akosilε do nu, ipari didan... Gangan nu e mi do ayi do."','t2.s':'E blo igbeyawo ni 2023',
  't3.tx':'"Egba odo diamant o nyi numeyε. Diamant dokpo dokpo dan kpo imole e wa gbadahu."','t3.s':'Onibaara e no wa',
  't4.tx':'"Chevaliere pataki kpo akosilε miton le nyi ise-ona. Egbε miton wa bo do suuru."','t4.s':'Onibaara fun xwe 5',
  't5.tx':'"Ile-isẹ won je aseyori. Ipeye je aipeye. Un na no le bo na yi si Eclat Royal."','t5.s':'Onibaara fun xwe 2',
  'promo.t':'Nuno Gbeta','promo.s':'Akosilε do hwebiohwenu lori gbogbo ori kpo koodu ECLAT2025','promo.c':'Un blo nuwlanwlan',
  'con.lbl':'Bla Mi','con.ttl':'Je mi blo wexo towe papoo',
  'ci.a':'Fi e mi de','ci.p':'Fonu / WhatsApp','ci.e':'Imεeli','ci.h':'Hwenu','ci.h1':'Finentii-Azanzan: 9h-19h','ci.h2':'E de gbeta do Su',
  'f.nm':'Nyikoo towe','f.em':'Imεeli','f.ph':'Fonu','f.it':'Iru wexo','f.sel':'-- So --','f.ms':'Xo','f.mp':'Do wexo e o do ayi do...','f.sb':'Sen ibeerε ce','f.ok':'Akpe! Joaillier miton na bla we do hwenu 24 me.',
  'dev.badge':'PORTFOLIO AZON','dev.ttl':'E blo nu','dev.role':'Mεde-webo',
  'dev.desc':'Webo elo blo kplon nu azon portfolio ton — HTML5, CSS3, JavaScript, 6 ede, KKiaPay.',
  'dev.port':'Portfolio','dev.notice':'Afihan portfolio. Sa gidi de ma de a.',
  'foot.tg':'Nuwiwa wexo mimo sin 1998.','foot.port':'Portfolio Azon',
  'foot.c1':'Ajo le','foot.c2':'Xo','foot.c3':'Nusisen',
  'foot.cgv':'CGV','foot.priv':'Nudite','foot.cert':'Ifowosi',
  'foot.rights':'To le bi jo mi','foot.made':'Portfolio - E blo kpo ife',
  'cat.page.ttl':'Ajo Miton','cat.page.sub':'Mo wexo miton le bi.',
  'fcat.all':'Bi','sort.lbl':'Tlen nipase','sort.def':'Adanwo','sort.pa':'Owo up','sort.pd':'Owo down','sort.nm':'Nyiko A-Z',
  'cat.none':'Wexo dokpo le do eka elo me a.','port.see':'Mo nujlojlowu',
  'det.stock':'Wa','det.mat':'Ohun elo','det.stone':'Okuta','det.weight':'Iwo','det.guar':'Idaniloji',
  'btn.buynow':'Xo bayii - Sa','det.guar2':'Nuno to gbe - Ifiranσε alaaaboo',
  'dlv.city':'Ilu / Adugbo','dlv.addr':'Adiresε pipe',
  'pay.ttl':'Do ase towe pe','pay.how':'Nuu domlen a jlo bo na mo wexo towe?',
  'pay.pickup':'Sa & Wa gba','pay.pickup.s':'Gba do xo do hwenu 24',
  'pay.delivery':'Sa & Je mi ran','pay.delivery.s':'Ifiranσε alaaaboo azaan 2-5',
  'pay.addr.ttl':'Adiresε nufio ton','btn.pay':'Yi si sa',
  'kkia.phone':'Nomba fonu','kkia.hint':'Sandbox - nomba debuu na wa',
  'kkia.confirm':'Jerisi sa',
  'kkia.card.num':'Nomba kaadi (test)','kkia.card.exp':'Ipari',
  'kkia.card.name':'Nyiko lori kaadi','kkia.card.hint':'Awon isofunni iro - ko si idanwo gidi',
  'kkia.ssl':'Sa alaaaboo KKiaPay Sandbox',
  'pay.proc':'Do blo...','pay.proc.s':'Ma pa feresε elo',
  'pay.ok.ttl':'Sa Do Do!','pay.ok.msg':'Ase towe gbajima.',
  'pay.ok.cont':'Ten xo nu','pay.ok.home':'Le bo na yi do agbogbo',
  'pay.ok.note':'Afihan portfolio - Sa gidi de ma de a.',
},
es:{
  'nav.home':'Inicio','nav.catalogue':'Catalogo','nav.about':'Casa','nav.craft':'Artesania','nav.testi':'Resenas','nav.contact':'Contacto','nav.portfolio':'Portfolio Dev',
  'hero.eye':'Casa de Joyeria Fina desde 1998','hero.t1':'La eternidad','hero.t2':'se lleva en el dedo',
  'hero.sub':'Cada joya es una declaracion de amor cincelada en oro — creada para perdurar generaciones.',
  'hero.cta':'Explorar nuestras joyas','hero.cta2':'Crear a medida',
  'hs1':'Joyas creadas','hs2':'Anos de arte','hs3':'Satisfaccion',
  'hp1':'Oro 18 quilates','hp1s':'Diamantes GIA','hp2':'Garantia de por vida','hp2s':'Punzon oficial',
  'cat1.n':'Anillos de Compromiso','cat2.n':'Joyeria de Boda','cat3.n':'Cadenas y Collares','cat4.n':'Pulseras','cat5.n':'Pendientes','cat6.n':'Coleccion Hombre',
  'feat.lbl':'Piezas de Excepcion','feat.ttl':'Nuestros favoritos','feat.all':'Explorar el catalogo completo',
  'badge.new':'Nuevo','badge.hot':'Bestseller','badge.promo':'-15%',
  'btn.view':'Ver','btn.buy':'Comprar','btn.back':'Volver',
  'p1.n':'Solitario Eternidad','p1.p':'350.000 FCFA','p2.n':'Alianza Lumiere Duo','p2.p':'280.000 FCFA',
  'p3.n':'Rio de Diamantes','p3.p':'420.000 FCFA','p4.n':'Brazalete Real','p4.old':'260.000','p4.p':'221.000 FCFA',
  'p5.n':'Gotas de Zafiro','p6.n':'Sello Rubi','p7.n':'Solitario Rosa','p8.n':'Alianza Pura',
  'p9.n':'Cadena Eslabon','p10.n':'Brazalete Esmeralda','p11.n':'Aros de Zafiro','p12.n':'Sello Onice',
  'descP1':'Solitario en oro blanco 18k con diamante 0,5ct certificado GIA. Un clasico para una propuesta inolvidable.',
  'descP2':'Alianza duo en oro amarillo 18k con pave de diamantes. La promesa perfecta grabada en oro.',
  'descP3':'Collar riviera en oro blanco 18k con 2ct de diamantes. Brillo excepcional.',
  'descP4':'Brazalete en oro amarillo 18k con diamantes 0,8ct en pave. Elegancia en la muneca.',
  'descP5':'Pendientes en oro blanco 18k engastados con zafiros naturales.',
  'descP6':'Sello en oro amarillo 24k con rubi central tallado. Simbolo de poder.',
  'descP7':'Solitario en oro rosa 18k con diamante 1ct talla brillante.',
  'descP8':'Alianza lisa en oro blanco 18k, pulido espejo.',
  'descP9':'Cadena malla ancla en oro amarillo 18k. Solida, elegante, intemporal.',
  'descP10':'Brazalete en oro rosa 18k con esmeraldas naturales.',
  'descP11':'Aros en oro blanco 18k con zafiros naturales azules.',
  'descP12':'Sello hombre en oro amarillo 24k con onice negro.',
  'about.lbl':'Nuestra Casa','about.ttl':'26 anos de excelencia joyera',
  'about.q':'"El oro es eterno. Nosotros le damos un alma."',
  'about.p1':'Fundada en 1998, Eclat Royal perpetua el arte de la joyeria fina con pasion.',
  'about.p2':'No vendemos simples joyas — creamos herencias destinadas a cruzar generaciones.',
  'about.cta':'Visitar nuestro taller',
  'av1':'Diamantes certificados','av2':'Oro 18 & 24 quilates','av3':'Artesania de arte','av4':'A medida',
  'sf.lbl':'Nuestra Artesania','sf.ttl':'Del oro bruto a la joya eterna',
  'sf1.t':'Diseno','sf1.d':'Su vision toma forma con nuestros disenadores expertos.',
  'sf2.t':'Fundicion','sf2.d':'El oro puro se funde y da forma por nuestros maestros orfebres.',
  'sf3.t':'Engaste','sf3.d':'Cada diamante se engasta a mano con precision absoluta.',
  'sf4.t':'Acabado','sf4.d':'Pulido, control de calidad y punzonado. Listo para la eternidad.',
  'testi.lbl':'Confian en Nosotros','testi.ttl':'Historias de amor grabadas en oro',
  't1.tx':'"El anillo de compromiso es impresionante. Eclat Royal convirtio mi pedida en pura magia."','t1.s':'Cliente desde 3 anos',
  't2.tx':'"Nuestras alianzas a medida son perfectas. El grabado, el acabado... Exactamente lo que queriamos."','t2.s':'Casados en 2023',
  't3.tx':'"El collar de diamantes es una maravilla. Cada diamante brilla con una claridad increible."','t3.s':'Clienta fiel',
  't4.tx':'"Mi sello a medida es una obra de arte. El equipo me asesoró con excelencia."','t4.s':'Cliente desde 5 anos',
  't5.tx':'"Su taller es una institucion. La calidad es impecable. Siempre volvere."','t5.s':'Clienta desde 2 anos',
  'promo.t':'Oferta Exclusiva','promo.s':'Grabado gratis en cualquier alianza con codigo ECLAT2025','promo.c':'Aprovechar',
  'con.lbl':'Contactenos','con.ttl':'Creemos su joya juntos',
  'ci.a':'Direccion','ci.p':'Tel / WhatsApp','ci.e':'Email','ci.h':'Horarios','ci.h1':'Lun-Sab: 9h-19h','ci.h2':'Con cita los domingos',
  'f.nm':'Nombre y Apellido','f.em':'Email','f.ph':'Telefono','f.it':'Tipo de joya','f.sel':'-- Seleccionar --','f.ms':'Mensaje','f.mp':'Describa su joya ideal...','f.sb':'Enviar mi solicitud','f.ok':'Gracias! Nuestro joyero le contactara en 24h.',
  'dev.badge':'PROYECTO PORTFOLIO','dev.ttl':'Realizado por','dev.role':'Desarrollador Web Full-stack',
  'dev.desc':'Este sitio multipagina fue desarrollado como proyecto portfolio — HTML5, CSS3, JavaScript, 6 idiomas, KKiaPay.',
  'dev.port':'Portfolio','dev.notice':'Demo portfolio. No hay transacciones reales.',
  'foot.tg':'El arte de la joyeria fina desde 1998.','foot.port':'Proyecto Portfolio',
  'foot.c1':'Colecciones','foot.c2':'Casa','foot.c3':'Info',
  'foot.cgv':'T&C','foot.priv':'Privacidad','foot.cert':'Certificaciones',
  'foot.rights':'Todos los derechos reservados','foot.made':'Proyecto Portfolio - Con amor',
  'cat.page.ttl':'Nuestro Catalogo','cat.page.sub':'Descubra todas nuestras piezas.',
  'fcat.all':'Todo','sort.lbl':'Ordenar','sort.def':'Por defecto','sort.pa':'Precio asc','sort.pd':'Precio desc','sort.nm':'Nombre A-Z',
  'cat.none':'No hay joyas en esta categoria.','port.see':'Ver detalles',
  'det.stock':'En stock','det.mat':'Material','det.stone':'Piedra','det.weight':'Peso','det.guar':'Garantia',
  'btn.buynow':'Comprar ahora - Pagar','det.guar2':'Garantia de por vida - Entrega segura',
  'dlv.city':'Ciudad / Barrio','dlv.addr':'Direccion completa',
  'pay.ttl':'Finalizar su pedido','pay.how':'Como desea recibir su joya?',
  'pay.pickup':'Pagar & Recoger','pay.pickup.s':'Recoge en tienda en 24h',
  'pay.delivery':'Pagar & Recibir en casa','pay.delivery.s':'Entrega segura 2-5 dias',
  'pay.addr.ttl':'Direccion de entrega','btn.pay':'Proceder al pago',
  'kkia.phone':'Numero de telefono','kkia.hint':'Sandbox - cualquier numero funciona',
  'kkia.confirm':'Confirmar el pago',
  'kkia.card.num':'Numero de tarjeta (test)','kkia.card.exp':'Caducidad',
  'kkia.card.name':'Nombre en la tarjeta','kkia.card.hint':'Datos ficticios - sin cargo real',
  'kkia.ssl':'Pago seguro KKiaPay Sandbox',
  'pay.proc':'Procesando...','pay.proc.s':'No cierre esta ventana',
  'pay.ok.ttl':'Pago Confirmado!','pay.ok.msg':'Su pedido ha sido registrado.',
  'pay.ok.cont':'Continuar comprando','pay.ok.home':'Volver al inicio',
  'pay.ok.note':'Demo portfolio - No hay transaccion real.',
},
de:{
  'nav.home':'Startseite','nav.catalogue':'Katalog','nav.about':'Haus','nav.craft':'Handwerk','nav.testi':'Bewertungen','nav.contact':'Kontakt','nav.portfolio':'Portfolio',
  'hero.eye':'Feinschmuck-Haus seit 1998','hero.t1':'Die Ewigkeit','hero.t2':'tragt man am Finger',
  'hero.sub':'Jedes Schmuckstueck ist eine Liebeserklarung in Gold - geschaffen fuer die Ewigkeit.',
  'hero.cta':'Schmuck entdecken','hero.cta2':'Individuell anfertigen',
  'hs1':'Kreierte Stuecke','hs2':'Jahre Kunst','hs3':'Zufriedenheit',
  'hp1':'18-karatiges Gold','hp1s':'GIA-Diamanten','hp2':'Lebenslange Garantie','hp2s':'Offizieller Stempel',
  'cat1.n':'Verlobungsringe','cat2.n':'Hochzeitsschmuck','cat3.n':'Ketten und Halsketten','cat4.n':'Armbaender','cat5.n':'Ohrringe','cat6.n':'Herren-Kollektion',
  'feat.lbl':'Aussergewoehnliche Stuecke','feat.ttl':'Unsere Favoriten','feat.all':'Gesamten Katalog erkunden',
  'badge.new':'Neu','badge.hot':'Bestseller','badge.promo':'-15%',
  'btn.view':'Ansehen','btn.buy':'Kaufen','btn.back':'Zurueck',
  'p1.n':'Ewigkeits-Solitaer','p2.n':'Lumiere Duo Band','p3.n':'Diamant-Riviere','p4.n':'Royal-Armband',
  'p5.n':'Saphir-Tropfen','p6.n':'Rubin-Siegelring','p7.n':'Rose-Solitaer','p8.n':'Pure Band',
  'p9.n':'Ankerkette','p10.n':'Smaragd-Armband','p11.n':'Saphir-Creolen','p12.n':'Onyx-Siegelring',
  'descP1':'Weissgold-18k-Solitaer mit 0,5ct GIA-Diamant. Ein zeitloser Klassiker fuer einen unvergesslichen Antrag.',
  'descP2':'Gelbgold-18k-Duo-Band mit vollem Diamant-Pave. Das perfekte Versprechen in Gold graviert.',
  'descP3':'Weissgold-18k-Halskette mit 2ct Diamanten. Aussergewoehnlicher Glanz fuer grosse Anlaesse.',
  'descP4':'Gelbgold-18k-Armreif mit 0,8ct Pave-Diamanten. Eleganz und Raffinesse am Handgelenk.',
  'descP5':'Weissgold-18k-Ohrringe mit natuerlichen Saphiren. Leichtigkeit und Glanz fuer jeden Tag.',
  'descP6':'24k-Gelbgold-Siegelring mit zentralem geschliffenen Rubin.',
  'descP7':'Roségold-18k-Solitaer mit 1ct Brillantschliff-Diamant.',
  'descP8':'Glattes Weissgold-18k-Band, spiegelpoliert.',
  'descP9':'Gelbgold-18k-Ankerkette. Robust, elegant, zeitlos.',
  'descP10':'Roségold-18k-Armreif mit natuerlichen Smaragden.',
  'descP11':'Weissgold-18k-Creolen mit natuerlichen blauen Saphiren.',
  'descP12':'24k-Gelbgold-Herren-Siegelring mit schwarzem Onyx.',
  'about.lbl':'Unser Haus','about.ttl':'26 Jahre Schmuck-Exzellenz',
  'about.q':'"Gold ist ewig. Wir geben ihm eine Seele."',
  'about.p1':'1998 gegruendet, setzt Eclat Royal die Kunst des Feinschmucks mit Leidenschaft fort.',
  'about.p2':'Wir verkaufen keine einfachen Schmuckstuecke - wir erschaffen Erbstuecke.',
  'about.cta':'Unser Atelier besuchen',
  'av1':'Zertifizierte Diamanten','av2':'18 & 24 Karat Gold','av3':'Kunsthandwerk','av4':'Massanfertigung',
  'sf.lbl':'Unser Handwerk','sf.ttl':'Vom Rohgold zum ewigen Schmuck',
  'sf1.t':'Design','sf1.d':'Ihre Vision nimmt mit unseren Experten Gestalt an.',
  'sf2.t':'Guss','sf2.d':'Reines Gold wird von unseren Meistergoldschmieden gegossen.',
  'sf3.t':'Steinfassung','sf3.d':'Jeder Diamant wird von Hand mit absoluter Praezision gefasst.',
  'sf4.t':'Veredelung','sf4.d':'Polieren, Qualitaetskontrolle und Stempelung. Fuer die Ewigkeit bereit.',
  'testi.lbl':'Sie Vertrauen Uns','testi.ttl':'Liebesgeschichten in Gold graviert',
  't1.tx':'"Der Verlobungsring ist atemberaubend. Eclat Royal verwandelte meinen Antrag in pure Magie."','t1.s':'Kunde seit 3 Jahren',
  't2.tx':'"Unsere massgefertigten Eheringe sind perfekt. Die Gravur, die Oberflaeche... Genau was wir wollten."','t2.s':'Verheiratet 2023',
  't3.tx':'"Die Diamant-Riviere ist ein Wunder. Jeder Diamant strahlt mit unglaublicher Klarheit."','t3.s':'Treue Kundin',
  't4.tx':'"Mein Siegelring mit Initialen ist ein Meisterstueck. Das Team beriet mich mit Exzellenz."','t4.s':'Kunde seit 5 Jahren',
  't5.tx':'"Ihr Atelier ist eine Institution. Die Qualitaet ist tadellos. Ich werde immer zurueckkehren."','t5.s':'Kundin seit 2 Jahren',
  'promo.t':'Exklusives Angebot','promo.s':'Gravur gratis bei jeder Ehering-Bestellung mit Code ECLAT2025','promo.c':'Angebot nutzen',
  'con.lbl':'Kontaktieren Sie uns','con.ttl':'Lassen Sie uns Ihren Schmuck kreieren',
  'ci.a':'Adresse','ci.p':'Tel / WhatsApp','ci.e':'E-Mail','ci.h':'Oeffnungszeiten','ci.h1':'Mo-Sa: 9-19 Uhr','ci.h2':'Nach Vereinbarung sonntags',
  'f.nm':'Vor- & Nachname','f.em':'E-Mail','f.ph':'Telefon','f.it':'Art des Schmucks','f.sel':'-- Auswaehlen --','f.ms':'Nachricht','f.mp':'Beschreiben Sie Ihren idealen Schmuck...','f.sb':'Anfrage senden','f.ok':'Danke! Unser Juwelier kontaktiert Sie innerhalb von 24h.',
  'dev.badge':'PORTFOLIO-PROJEKT','dev.ttl':'Erstellt von','dev.role':'Full-stack-Webentwickler',
  'dev.desc':'Diese mehrseitige Website wurde als Portfolio-Projekt entwickelt — HTML5, CSS3, JavaScript, 6 Sprachen, KKiaPay.',
  'dev.port':'Portfolio','dev.notice':'Portfolio-Demo. Keine echten Transaktionen.',
  'foot.tg':'Die Kunst der Feinschmuckarbeit seit 1998.','foot.port':'Portfolio-Projekt',
  'foot.c1':'Kollektionen','foot.c2':'Haus','foot.c3':'Info',
  'foot.cgv':'AGB','foot.priv':'Datenschutz','foot.cert':'Zertifizierungen',
  'foot.rights':'Alle Rechte vorbehalten','foot.made':'Portfolio-Projekt - Mit Liebe',
  'cat.page.ttl':'Unser Katalog','cat.page.sub':'Entdecken Sie alle unsere Stuecke.',
  'fcat.all':'Alle','sort.lbl':'Sortieren','sort.def':'Standard','sort.pa':'Preis auf','sort.pd':'Preis ab','sort.nm':'Name A-Z',
  'cat.none':'Keine Schmuckstuecke in dieser Kategorie.','port.see':'Details ansehen',
  'det.stock':'Auf Lager','det.mat':'Material','det.stone':'Stein','det.weight':'Gewicht','det.guar':'Garantie',
  'btn.buynow':'Jetzt kaufen - Bezahlen','det.guar2':'Lebenslange Garantie - Sichere Lieferung',
  'dlv.city':'Stadt / Viertel','dlv.addr':'Vollstaendige Adresse',
  'pay.ttl':'Bestellung abschliessen','pay.how':'Wie moechten Sie Ihren Schmuck erhalten?',
  'pay.pickup':'Zahlen & Abholen','pay.pickup.s':'Im Geschaeft innerhalb 24h abholen',
  'pay.delivery':'Zahlen & Liefern lassen','pay.delivery.s':'Sichere Lieferung 2-5 Tage',
  'pay.addr.ttl':'Lieferadresse','btn.pay':'Zur Zahlung',
  'kkia.phone':'Telefonnummer','kkia.hint':'Sandbox - beliebige Nummer',
  'kkia.confirm':'Zahlung bestaetigen',
  'kkia.card.num':'Kartennummer (test)','kkia.card.exp':'Ablauf',
  'kkia.card.name':'Name auf der Karte','kkia.card.hint':'Fiktive Daten - keine echte Abbuchung',
  'kkia.ssl':'Sichere Zahlung KKiaPay Sandbox',
  'pay.proc':'Wird verarbeitet...','pay.proc.s':'Dieses Fenster nicht schliessen',
  'pay.ok.ttl':'Zahlung Bestaetigt!','pay.ok.msg':'Ihre Bestellung wurde aufgenommen.',
  'pay.ok.cont':'Weiter einkaufen','pay.ok.home':'Zur Startseite',
  'pay.ok.note':'Portfolio-Demo - Keine echte Transaktion.',
},
};

const LM={fr:{flag:'🇫🇷',code:'FR'},en:{flag:'🇬🇧',code:'EN'},yo:{flag:'🇳🇬',code:'YO'},gn:{flag:'🇧🇯',code:'GN'},es:{flag:'🇪🇸',code:'ES'},de:{flag:'🇩🇪',code:'DE'}};

/* ── STATE ── */
let lang=localStorage.getItem('j-lang')||'fr';
let theme=localStorage.getItem('j-theme')||'light';
let tIdx=0, curProd=null, dlvMode='pickup';

/* ── BOOT ── */
document.addEventListener('DOMContentLoaded',function(){
  initLoader();
  initCursor();
  applyTheme(theme);
  applyLang(lang);
  initHeader();
  initBurger();
  initLangs();
  initThemes();
  initReveal();
  initCounters();
  initCarousel();
  initSparkles();
  initForm();
  initBTT();
  initSmooth();
  document.querySelectorAll('.fca-wish,.pc-wish').forEach(function(b){b.addEventListener('click',function(){this.classList.toggle('on');});});
  var pg=detectPage();
  if(pg==='catalogue'){initCatalogue();}
  if(pg==='detail'){initDetail();initPayModal();}
});

function detectPage(){
  var p=location.pathname;
  if(p.includes('catalogue'))return'catalogue';
  if(p.includes('detail'))return'detail';
  return'index';
}

/* ── LOADER ── */
function initLoader(){
  document.body.style.overflow='hidden';
  window.addEventListener('load',function(){
    setTimeout(function(){
      var l=document.getElementById('loader');
      if(l)l.classList.add('out');
      document.body.style.overflow='';
      document.querySelectorAll('.hero .reveal-up,.hero .reveal-right').forEach(function(el){el.classList.add('visible');});
    },900);
  });
}

/* ── CURSOR ── */
function initCursor(){
  var dot=document.getElementById('cDot'),ring=document.getElementById('cRing');
  if(!dot||window.matchMedia('(hover:none)').matches)return;
  var rx=0,ry=0;
  document.addEventListener('mousemove',function(e){
    dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';rx=e.clientX;ry=e.clientY;
  });
  (function loop(){
    var cx=parseFloat(ring.style.left)||0,cy=parseFloat(ring.style.top)||0;
    ring.style.left=(cx+(rx-cx)*.12)+'px';ring.style.top=(cy+(ry-cy)*.12)+'px';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover',function(e){
    ring.classList.toggle('big',!!(e.target&&e.target.closest&&e.target.closest('a,button,.cat-card,.feat-card,.prod-card,.pay-opt')));
  });
}

/* ── THEME ── */
function applyTheme(t){
  theme=t;document.documentElement.setAttribute('data-theme',t);localStorage.setItem('j-theme',t);
}
function initThemes(){
  ['tbD','tbM2'].forEach(function(id){
    var el=document.getElementById(id);
    if(el)el.addEventListener('click',function(){applyTheme(theme==='light'?'dark':'light');});
  });
}

/* ── LANGUAGE ── */
function applyLang(l){
  lang=l;localStorage.setItem('j-lang',l);document.documentElement.setAttribute('lang',l);
  var t=T[l]||T.fr;
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k=el.getAttribute('data-i18n');if(t[k]!=null)el.textContent=t[k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    var k=el.getAttribute('data-i18n-ph');if(t[k]!=null)el.placeholder=t[k];
  });
  var m=LM[l]||LM.fr;
  ['lfD','lfM2'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=m.flag;});
  var lc=document.getElementById('lcD');if(lc)lc.textContent=m.code;
  document.querySelectorAll('.lo').forEach(function(o){o.classList.toggle('active',o.getAttribute('data-lang')===l);});
  var pg=detectPage();
  if(pg==='catalogue')renderProducts();
  if(pg==='detail')renderDetail();
}

function initLangs(){
  [['lwD','lbD','ldropD'],['lwM2','lbM2','ldropM2']].forEach(function(arr){
    var wrap=document.getElementById(arr[0]),btn=document.getElementById(arr[1]),drop=document.getElementById(arr[2]);
    if(!wrap||!btn||!drop)return;
    btn.addEventListener('click',function(e){e.stopPropagation();wrap.classList.toggle('open');});
    drop.querySelectorAll('.lo').forEach(function(o){
      o.addEventListener('click',function(){applyLang(o.getAttribute('data-lang'));wrap.classList.remove('open');});
    });
    document.addEventListener('click',function(e){if(!wrap.contains(e.target))wrap.classList.remove('open');});
  });
}

/* ── HEADER ── */
function initHeader(){
  var h=document.getElementById('header');
  if(!h)return;
  window.addEventListener('scroll',function(){h.classList.toggle('scrolled',window.scrollY>40);},{passive:true});
}

/* ── BURGER ── */
function initBurger(){
  var burger=document.getElementById('burger'),drawer=document.getElementById('drawer'),
      overlay=document.getElementById('drwOverlay'),closeBtn=document.getElementById('drwClose');
  if(!burger||!drawer)return;
  function open(){drawer.classList.add('open');if(overlay)overlay.classList.add('show');burger.classList.add('open');burger.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
  function close(){drawer.classList.remove('open');if(overlay)overlay.classList.remove('show');burger.classList.remove('open');burger.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  burger.addEventListener('click',open);
  if(closeBtn)closeBtn.addEventListener('click',close);
  if(overlay)overlay.addEventListener('click',close);
  drawer.querySelectorAll('a[href]').forEach(function(a){a.addEventListener('click',close);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();closePayModal();}});
}

/* ── REVEAL ── */
function initReveal(){
  var els=Array.from(document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right,.reveal-zoom')).filter(function(el){return!el.closest('.hero');});
  if(!els.length)return;
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
  },{threshold:.1,rootMargin:'0px 0px -28px 0px'});
  els.forEach(function(el){obs.observe(el);});
}

/* ── COUNTERS ── */
function initCounters(){
  var cnts=document.querySelectorAll('.jcnt[data-target]');
  if(!cnts.length)return;
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){animCount(e.target);obs.unobserve(e.target);}});
  },{threshold:.5});
  cnts.forEach(function(c){obs.observe(c);});
}
function animCount(el){
  var target=+el.getAttribute('data-target'),dur=1600,t0=performance.now();
  (function tick(now){
    var p=Math.min((now-t0)/dur,1);
    el.textContent=Math.round((1-Math.pow(1-p,3))*target).toLocaleString();
    if(p<1)requestAnimationFrame(tick);
  })(performance.now());
}

/* ── SPARKLES ── */
function initSparkles(){
  var c=document.getElementById('sparkles');if(!c)return;
  for(var i=0;i<20;i++){
    var p=document.createElement('div');
    var s=Math.random()*3+1,x=Math.random()*100,y=Math.random()*100,d=Math.random()*6+4,dl=Math.random()*5;
    p.style.cssText='position:absolute;left:'+x+'%;top:'+y+'%;width:'+s+'px;height:'+s+'px;background:var(--vi-lt);border-radius:50%;opacity:0;animation:spkF '+d+'s '+dl+'s ease-in-out infinite';
    c.appendChild(p);
  }
  if(!document.getElementById('spkKF')){
    var s=document.createElement('style');s.id='spkKF';
    s.textContent='@keyframes spkF{0%,100%{opacity:0;transform:translateY(0) scale(1)}20%{opacity:.7}50%{opacity:.4;transform:translateY(-25px) scale(1.3)}80%{opacity:.6}}';
    document.head.appendChild(s);
  }
}

/* ── CAROUSEL ── */
function initCarousel(){
  var outer=document.querySelector('.testi-outer'),track=document.getElementById('testiTrack'),
      prev=document.getElementById('tPrev'),next=document.getElementById('tNext'),dotsW=document.getElementById('tDots');
  if(!track||!outer)return;
  var cards=Array.from(track.querySelectorAll('.tc')),total=cards.length,GAP=18;
  function pv(){var w=outer.clientWidth;return w<560?1:w<900?2:3;}
  function size(){var n=pv(),ow=outer.clientWidth,cw=Math.floor((ow-GAP*(n-1))/n);cards.forEach(function(c){c.style.width=cw+'px';});return cw;}
  function buildDots(){
    if(!dotsW)return;dotsW.innerHTML='';
    var n=pv(),pages=Math.ceil(total/n);
    for(var i=0;i<pages;i++){
      var d=document.createElement('button');d.className='tdot'+(i===0?' on':'');d.setAttribute('aria-label','Slide '+(i+1));
      (function(idx){d.addEventListener('click',function(){goTo(idx*pv());});})(i);
      dotsW.appendChild(d);
    }
  }
  function goTo(idx){
    var n=pv(),cw=size();tIdx=Math.max(0,Math.min(idx,total-n));
    track.style.transform='translateX(-'+(tIdx*(cw+GAP))+'px)';
    if(dotsW)dotsW.querySelectorAll('.tdot').forEach(function(d,i){d.classList.toggle('on',i===Math.floor(tIdx/n));});
  }
  size();buildDots();goTo(0);
  if(prev)prev.addEventListener('click',function(){goTo(tIdx-pv());});
  if(next)next.addEventListener('click',function(){var n=pv();goTo(tIdx+n>=total?0:tIdx+n);});
  var auto=setInterval(function(){var n=pv();goTo(tIdx+n>=total?0:tIdx+n);},5000);
  track.addEventListener('mouseenter',function(){clearInterval(auto);});
  track.addEventListener('mouseleave',function(){auto=setInterval(function(){var n=pv();goTo(tIdx+n>=total?0:tIdx+n);},5000);});
  var tx0=0;
  track.addEventListener('touchstart',function(e){tx0=e.touches[0].clientX;},{passive:true});
  track.addEventListener('touchend',function(e){var d=tx0-e.changedTouches[0].clientX;if(Math.abs(d)>42)d>0?goTo(tIdx+1):goTo(tIdx-1);});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){buildDots();goTo(0);},110);});
}

/* ── FORM ── */
function initForm(){
  var form=document.getElementById('cForm'),ok=document.getElementById('fOk');
  if(!form)return;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var btn=form.querySelector('button[type="submit"]');
    if(btn){btn.disabled=true;btn.textContent='...';}
    setTimeout(function(){
      form.reset();
      if(ok){ok.classList.add('show');setTimeout(function(){ok.classList.remove('show');},5000);}
      if(btn){btn.disabled=false;btn.textContent=(T[lang]||T.fr)['f.sb']||'Envoyer';}
    },1100);
  });
}

/* ── BTT ── */
function initBTT(){
  var btn=document.getElementById('btt');if(!btn)return;
  window.addEventListener('scroll',function(){btn.classList.toggle('on',window.scrollY>400);},{passive:true});
  btn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
}

/* ── SMOOTH ── */
function initSmooth(){
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var t=document.querySelector(a.getAttribute('href'));
      if(!t)return;e.preventDefault();
      var hh=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||68;
      window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-hh-8,behavior:'smooth'});
    });
  });
}

/* ── CATALOGUE ── */
var activeCat='all',sortMode='default';
function initCatalogue(){
  var urlCat=new URLSearchParams(location.search).get('cat')||'all';
  activeCat=urlCat;
  document.querySelectorAll('.fcat').forEach(function(btn){
    btn.classList.toggle('active',btn.getAttribute('data-cat')===activeCat);
    btn.addEventListener('click',function(){
      activeCat=btn.getAttribute('data-cat');
      document.querySelectorAll('.fcat').forEach(function(b){b.classList.remove('active');});
      btn.classList.add('active');
      renderProducts();
      history.replaceState(null,'',activeCat==='all'?location.pathname:'?cat='+activeCat);
    });
  });
  var sel=document.getElementById('sortSel');
  if(sel)sel.addEventListener('change',function(){sortMode=sel.value;renderProducts();});
  renderProducts();
}
function renderProducts(){
  var grid=document.getElementById('prodGrid'),noRes=document.getElementById('noRes');
  if(!grid)return;
  var t=T[lang]||T.fr;
  var prods=activeCat==='all'?PRODUCTS.slice():PRODUCTS.filter(function(p){return p.cat===activeCat;});
  if(sortMode==='price-asc')prods.sort(function(a,b){return a.price-b.price;});
  else if(sortMode==='price-desc')prods.sort(function(a,b){return b.price-a.price;});
  else if(sortMode==='name')prods.sort(function(a,b){return(t[a.nk]||'').localeCompare(t[b.nk]||'');});
  grid.innerHTML='';
  if(!prods.length){if(noRes)noRes.style.display='block';return;}
  if(noRes)noRes.style.display='none';
  prods.forEach(function(p,i){
    var el=document.createElement('div');el.className='prod-card';
    var name=t[p.nk]||p.nk,catName=t['cat'+catIdx(p.cat)+'.n']||p.cat;
    var bdg=p.badge?'<div class="pc-badge b-'+p.badge+'">'+(t['badge.'+p.badge]||p.badge)+'</div>':'';
    var pr=p.old?'<span class="pc-price"><s>'+fmt(p.old)+'</s> <strong>'+fmt(p.price)+' FCFA</strong></span>':'<span class="pc-price">'+fmt(p.price)+' FCFA</span>';
    el.innerHTML='<div class="pc-img"><img src="'+p.img+'" alt="'+name+'" loading="lazy"/>'+bdg+'<div class="pc-acts"><button class="pc-wish" aria-label="Favoris">&#9825;</button></div></div><div class="pc-body"><p class="pc-cat">'+catName+'</p><h3>'+name+'</h3><div class="pc-foot">'+pr+'<a href="detail_bijoux.html?id='+p.id+'" class="btn btn-gem btn-sm">'+(t['btn.view']||'Voir')+'</a></div></div>';
    el.querySelector('.pc-wish').addEventListener('click',function(){this.classList.toggle('on');});
    grid.appendChild(el);
    setTimeout(function(){el.classList.add('visible');},i*50);
  });
}
function catIdx(cat){return{fiancailles:1,mariage:2,chaines:3,bracelets:4,oreilles:5,hommes:6}[cat]||1;}
function fmt(n){return Number(n).toLocaleString('fr-FR');}

/* ── DETAIL ── */
function initDetail(){renderDetail();}
function renderDetail(){
  var id=parseInt(new URLSearchParams(location.search).get('id'))||1;
  var prod=PRODUCTS.find(function(p){return p.id===id;})||PRODUCTS[0];
  curProd=prod;
  var section=document.getElementById('detailSection');if(!section)return;
  var t=T[lang]||T.fr,name=t[prod.nk]||prod.nk,desc=t[prod.dk]||'';
  var bn=document.getElementById('breadName');if(bn)bn.textContent=name;
  var priceHTML=prod.old?'<div class="det-price"><s>'+fmt(prod.old)+' FCFA</s> <strong>'+fmt(prod.price)+' FCFA</strong></div>':'<div class="det-price">'+fmt(prod.price)+' FCFA</div>';
  var thumbs=prod.imgs.map(function(img,i){return'<div class="det-thumb'+(i===0?' active':'')+'" data-idx="'+i+'"><img src="'+img+'" alt="" loading="lazy"/></div>';}).join('');
  section.innerHTML='<div class="detail-wrap"><div class="det-gallery"><div class="det-main"><img src="'+prod.imgs[0]+'" alt="'+name+'" id="mainImg"/></div><div class="det-thumbs">'+thumbs+'</div></div><div class="det-info"><p class="det-cat">'+(t['cat'+catIdx(prod.cat)+'.n']||prod.cat)+'</p><h1 class="det-name">'+name+'</h1><div class="det-rating"><span class="det-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span><span class="det-rev">(47 avis)</span></div>'+priceHTML+'<p class="det-stock">&#10003; '+(t['det.stock']||'En stock')+'</p><p class="det-desc">'+desc+'</p><div class="det-specs"><div class="ds"><span>'+(t['det.mat']||'Matiere')+'</span><span>'+prod.mat+'</span></div><div class="ds"><span>'+(t['det.stone']||'Pierre')+'</span><span>'+prod.stone+'</span></div><div class="ds"><span>'+(t['det.weight']||'Poids')+'</span><span>'+prod.weight+'</span></div><div class="ds"><span>'+(t['det.guar']||'Garantie')+'</span><span>'+prod.guar+'</span></div></div><div class="det-btns"><button class="btn btn-gem" id="buyBtn" style="font-size:.9rem;padding:14px">&#128179; '+(t['btn.buynow']||'Acheter maintenant')+'</button><button class="btn btn-ghost" id="wishBtn">&#9825; Favoris</button></div><p class="det-guar">&#128274; '+(t['det.guar2']||'Garantie a vie')+'</p></div></div>';
  section.querySelectorAll('.det-thumb').forEach(function(th){
    th.addEventListener('click',function(){
      section.querySelectorAll('.det-thumb').forEach(function(t){t.classList.remove('active');});
      th.classList.add('active');
      var mi=document.getElementById('mainImg');if(mi)mi.src=prod.imgs[parseInt(th.getAttribute('data-idx'))];
    });
  });
  var wb=document.getElementById('wishBtn');if(wb)wb.addEventListener('click',function(){this.classList.toggle('active');});
  var bb=document.getElementById('buyBtn');if(bb)bb.addEventListener('click',function(){openPayModal(prod);});
  document.title=name+' — Eclat Royal';
}

/* ── PAYMENT MODAL ── */
function initPayModal(){
  var modal=document.getElementById('payModal');if(!modal)return;
  ['payClose1','payClose2','payClose3'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('click',closePayModal);});
  var pb=document.getElementById('payBackdrop');if(pb)pb.addEventListener('click',closePayModal);
  var pickup=document.getElementById('optPickup'),delivery=document.getElementById('optDelivery');
  if(pickup)pickup.addEventListener('click',function(){dlvMode='pickup';showStep('stepKKia');loadKKia();});
  if(delivery)delivery.addEventListener('click',function(){dlvMode='delivery';showStep('stepAddr');});
  var b1=document.getElementById('backToOpts');if(b1)b1.addEventListener('click',function(){showStep('stepOpts');});
  var b2=document.getElementById('backToAddr');if(b2)b2.addEventListener('click',function(){showStep(dlvMode==='delivery'?'stepAddr':'stepOpts');});
  var goKKia=document.getElementById('goKKia');
  if(goKKia)goKKia.addEventListener('click',function(){
    var nm=document.getElementById('dlvName'),ph=document.getElementById('dlvPhone'),ci=document.getElementById('dlvCity');
    if(!nm||!nm.value.trim()||!ph||!ph.value.trim()||!ci||!ci.value.trim()){alert('Veuillez remplir tous les champs.');return;}
    showStep('stepKKia');loadKKia();
  });
  document.querySelectorAll('.kkia-mth').forEach(function(btn){
    btn.addEventListener('click',function(){
      document.querySelectorAll('.kkia-mth').forEach(function(b){b.classList.remove('active');});
      btn.classList.add('active');
      var m=btn.getAttribute('data-mth');
      var pm=document.getElementById('panelMobile'),pc=document.getElementById('panelCard');
      if(pm)pm.style.display=m==='mobile'?'block':'none';
      if(pc)pc.style.display=m==='card'?'block':'none';
    });
  });
  document.querySelectorAll('.kkia-op').forEach(function(btn){
    btn.addEventListener('click',function(){document.querySelectorAll('.kkia-op').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');});
  });
  var cn=document.getElementById('cardNum');
  if(cn)cn.addEventListener('input',function(){var v=cn.value.replace(/\D/g,'').substring(0,16);cn.value=v.replace(/(.{4})/g,'$1 ').trim();});
  var ce=document.getElementById('cardExp');
  if(ce)ce.addEventListener('input',function(){var v=ce.value.replace(/\D/g,'').substring(0,4);if(v.length>2)v=v.substring(0,2)+'/'+v.substring(2);ce.value=v;});
  var mb=document.getElementById('kkiaPayBtn');
  if(mb)mb.addEventListener('click',function(){
    var ph=document.getElementById('kkiaPhone');
    if(!ph||!ph.value.trim()){alert('Veuillez entrer un numero de telephone.');return;}
    simulatePay();
  });
  var cb=document.getElementById('kkiaCardBtn');
  if(cb)cb.addEventListener('click',function(){
    var num=document.getElementById('cardNum'),exp=document.getElementById('cardExp'),cvv=document.getElementById('cardCvv');
    if(!num||!num.value.trim()||!exp||!exp.value.trim()||!cvv||!cvv.value.trim()){alert('Veuillez remplir les informations de carte.');return;}
    simulatePay();
  });
}

function openPayModal(prod){
  curProd=prod;
  var modal=document.getElementById('payModal');if(!modal)return;
  var t=T[lang]||T.fr,name=t[prod.nk]||prod.nk;
  var sum=document.getElementById('paySummary');
  if(sum)sum.innerHTML='<strong>'+name+'</strong>'+(prod.old?'<span style="color:var(--tx3);font-size:.8rem;margin-left:8px;text-decoration:line-through">'+fmt(prod.old)+' FCFA</span>':'')+'<br><span style="font-size:1.05rem;font-weight:700;background:var(--gm);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+fmt(prod.price)+' FCFA</span>';
  var ka=document.getElementById('kkiaAmt');if(ka)ka.textContent=fmt(prod.price)+' FCFA';
  var kb=document.getElementById('kkiaBtnAmt');if(kb)kb.textContent='- '+fmt(prod.price)+' FCFA';
  var kc=document.getElementById('kkiaCardAmt');if(kc)kc.textContent='- '+fmt(prod.price)+' FCFA';
  showStep('stepOpts');
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closePayModal(){
  var modal=document.getElementById('payModal');if(!modal)return;
  modal.classList.remove('open');modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  setTimeout(function(){showStep('stepOpts');},380);
}
function showStep(id){
  ['stepOpts','stepAddr','stepKKia','stepProc','stepOk'].forEach(function(sid){
    var el=document.getElementById(sid);if(el)el.style.display=sid===id?'block':'none';
  });
}

/* ── KKiaPay Sandbox ──
   Integration: https://docs.kkiapay.me
   Le widget KKiaPay est charge depuis cdn.kkiapay.me/k.js
   Mode sandbox: sandbox=true, aucun montant reel debite
   Cle sandbox ci-dessous a remplacer par votre cle sandbox KKiaPay dashboard
*/
var KKIA_KEY='dfd13f90193c11f09341ab3c7dee0eb6';

function loadKKia(){
  if(!curProd)return;
  if(window.kkiapay){
    tryMountWidget();
    return;
  }
  var s=document.createElement('script');
  s.src='https://cdn.kkiapay.me/k.js';
  s.onload=function(){tryMountWidget();};
  s.onerror=function(){/* CDN indisponible: fallback UI deja visible */};
  document.head.appendChild(s);
}

function tryMountWidget(){
  /* Si le SDK KKiaPay est disponible, on enregistre les listeners.
     Notre UI sandbox sert de fallback visuel dans tous les cas.
     En production, remplacer KKIA_KEY par votre cle publique sandbox
     depuis https://dashboard.kkiapay.me */
  try{
    if(window.addSuccessListener)window.addSuccessListener(function(){simulatePaySuccess();});
    if(window.addFailedListener)window.addFailedListener(function(){alert('Paiement echoue (Sandbox). Reessayez.');});
  }catch(e){}
}

function simulatePay(){
  showStep('stepProc');
  /* KKiaPay Sandbox: delai de 5s simule le traitement du paiement.
     En production, le succes est notifie par le widget via addSuccessListener */
  setTimeout(function(){simulatePaySuccess();},5000);
}

function simulatePaySuccess(){
  var ref='ER-'+Date.now().toString().slice(-8).toUpperCase();
  var t=T[lang]||T.fr;
  var name=curProd?(t[curProd.nk]||curProd.nk):'Bijou';
  var mode=dlvMode==='pickup'?'Retrait en boutique sous 24h':'Livraison sous 2-5 jours';
  var refEl=document.getElementById('succRef');
  if(refEl)refEl.innerHTML='Reference Sandbox: <strong>'+ref+'</strong><br><small style="color:var(--tx3)">'+mode+'</small>';
  var msgEl=document.getElementById('succMsg');
  if(msgEl)msgEl.textContent=(t['pay.ok.msg']||'Votre commande a ete enregistree.')+' '+name+' - '+fmt(curProd?curProd.price:0)+' FCFA';
  showStep('stepOk');
}

/* ── PARALLAX ── */
window.addEventListener('scroll',function(){
  var sy=window.scrollY;
  document.querySelectorAll('.hero .orb').forEach(function(o,i){
    o.style.transform='translateY('+(sy*(i===0?.2:.13))+'px)';
  });
},{passive:true});
