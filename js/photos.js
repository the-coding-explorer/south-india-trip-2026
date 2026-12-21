/* Photo credits, licences & local files (originals on Wikimedia Commons). Updated 21 Dec 2026.
   -------------------------------------------------------------------------
   - Every picture is bundled in /assets so the page loads reliably and fast:
       hero   -> assets/hero-1920.jpg (high-res: assets/hero-3840.jpg, used via srcset in index.html)
       others -> assets/photos/<key>.jpg  (1280px, same key as below)
   - `remote` is the original Wikimedia CDN URL, used automatically as a fallback
     if a local file is ever missing.
   - `page` is the Commons file page with the photographer's full licence text —
     shown in the lightbox and worth keeping with any photo you reuse.
   - To swap a picture: replace assets/photos/<key>.jpg (or edit `src`).
   - Text in `title`, `credit`, `license`, `page` is shown verbatim in the lightbox.
   ------------------------------------------------------------------------- */
window.TRIP_PHOTOS = {
  "hero": {
    "title": "Panoramic view of sunrise at Kanyakumari",
    "src": "assets/hero-1920.jpg",
    "remote": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Panoramic_view_of_sunrise_at_Kanyakumari.jpg/3840px-Panoramic_view_of_sunrise_at_Kanyakumari.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Panoramic_view_of_sunrise_at_Kanyakumari.jpg",
    "credit": "Wise Droid",
    "license": "CC BY-SA 4.0"
  },
  "meenakshi-west-pano": {
    "title": "Meenakshi Amman West Tower",
    "src": "assets/photos/meenakshi-west-pano.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Meenakshi_Amman_West_Tower.jpg/1280px-Meenakshi_Amman_West_Tower.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Meenakshi_Amman_West_Tower.jpg",
    "credit": "KennyOMG",
    "license": "CC BY-SA 4.0"
  },
  "meenakshi-gopuram": {
    "title": "India Meenakshi Temple",
    "src": "assets/photos/meenakshi-gopuram.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/India_Meenakshi_Temple.jpg/1280px-India_Meenakshi_Temple.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:India_Meenakshi_Temple.jpg",
    "credit": "by Ashok666",
    "license": "CC BY-SA 2.0"
  },
  "meenakshi-towers": {
    "title": "MEENAKSHI TEMPLE-VIEW FROM WEST SIDE TOWER",
    "src": "assets/photos/meenakshi-towers.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/MEENAKSHI_TEMPLE-VIEW_FROM_WEST_SIDE_TOWER.jpg/1280px-MEENAKSHI_TEMPLE-VIEW_FROM_WEST_SIDE_TOWER.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:MEENAKSHI_TEMPLE-VIEW_FROM_WEST_SIDE_TOWER.jpg",
    "credit": "Mamichaelraj",
    "license": "CC BY-SA 4.0"
  },
  "meenakshi-corridor": {
    "title": "01MaduraiMeenakshiAmmanTemple&IndoorCorridorView",
    "src": "assets/photos/meenakshi-corridor.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/01MaduraiMeenakshiAmmanTemple%26IndoorCorridorView.jpg/1280px-01MaduraiMeenakshiAmmanTemple%26IndoorCorridorView.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:01MaduraiMeenakshiAmmanTemple%26IndoorCorridorView.jpg",
    "credit": "brad.coy",
    "license": "CC BY 2.0"
  },
  "meenakshi-shikhara": {
    "title": "Madurai Meenakshi temple shikhara",
    "src": "assets/photos/meenakshi-shikhara.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Madurai_Meenakshi_temple_shikhara.jpg/1280px-Madurai_Meenakshi_temple_shikhara.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Madurai_Meenakshi_temple_shikhara.jpg",
    "credit": "Flickr user fraboof",
    "license": "CC BY-SA 2.0"
  },
  "meenakshi-painting": {
    "title": "Madurai Meenakshi Temple painting",
    "src": "assets/photos/meenakshi-painting.jpg",
    "remote": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Madurai_Meenakshi_Temple_painting.JPG",
    "page": "https://commons.wikimedia.org/wiki/File:Madurai_Meenakshi_Temple_painting.JPG",
    "credit": "Flickr user @runtaipei",
    "license": "CC BY 2.0"
  },
  "thirumalai-mahal": {
    "title": "Le palais de Thirumalai Nayak (Madurai, Inde) (14143375983)",
    "src": "assets/photos/thirumalai-mahal.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Le_palais_de_Thirumalai_Nayak_%28Madurai%2C_Inde%29_%2814143375983%29.jpg/1280px-Le_palais_de_Thirumalai_Nayak_%28Madurai%2C_Inde%29_%2814143375983%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Le_palais_de_Thirumalai_Nayak_(Madurai,_Inde)_(14143375983).jpg",
    "credit": "Jean-Pierre Dalbéra from Paris, France",
    "license": "CC BY 2.0"
  },
  "gandhi-museum": {
    "title": "Gandhi Memorial Museum Madurai TamilNadu India.jpg",
    "src": "assets/photos/gandhi-museum.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Gandhi_Memorial_Museum_Madurai_TamilNadu_India.jpg/1280px-Gandhi_Memorial_Museum_Madurai_TamilNadu_India.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Gandhi_Memorial_Museum_Madurai_TamilNadu_India.jpg",
    "credit": "N. Vivekananthamoorthy",
    "license": "CC BY 4.0",
    "wide": false
  },
  "ramanathaswamy-wide": {
    "title": "Ramanathaswamy Temple Rameswaram (3)",
    "src": "assets/photos/ramanathaswamy-wide.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Ramanathaswamy_Temple_Rameswaram_%283%29.jpg/1280px-Ramanathaswamy_Temple_Rameswaram_%283%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_Rameswaram_(3).jpg",
    "credit": "Muralikrishna m",
    "license": "CC BY 4.0"
  },
  "ramanathaswamy-corridor": {
    "title": "Ramanathaswamy Temple corridor 01",
    "src": "assets/photos/ramanathaswamy-corridor.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Ramanathaswamy_Temple_corridor_01.jpg/1280px-Ramanathaswamy_Temple_corridor_01.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_corridor_01.jpg",
    "credit": "Rangan Datta Wiki",
    "license": "CC BY-SA 4.0"
  },
  "kalam-memorial": {
    "title": "Kalam Memorial 4",
    "src": "assets/photos/kalam-memorial.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Kalam_Memorial_4.jpg/1280px-Kalam_Memorial_4.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Kalam_Memorial_4.jpg",
    "credit": "Rangan Datta Wiki",
    "license": "CC BY-SA 4.0"
  },
  "pamban-bridges": {
    "title": "Rail and Road bridges, Rameswaram",
    "src": "assets/photos/pamban-bridges.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Rail_and_Road_bridges%2C_Rameswaram.jpg/1280px-Rail_and_Road_bridges%2C_Rameswaram.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Rail_and_Road_bridges,_Rameswaram.jpg",
    "credit": "Drajay1976",
    "license": "CC BY-SA 4.0"
  },
  "floating-stone": {
    "title": "Floating Stone",
    "src": "assets/photos/floating-stone.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Floating_Stone.jpg/1280px-Floating_Stone.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Floating_Stone.jpg",
    "credit": "Sasivarnan k c",
    "license": "CC BY 4.0"
  },
  "kanyakumari-sunrise": {
    "title": "Kanyakumari sunrise view PC MurugaNandu",
    "src": "assets/photos/kanyakumari-sunrise.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kanyakumari_sunrise_view_PC_MurugaNandu.jpg/1280px-Kanyakumari_sunrise_view_PC_MurugaNandu.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Kanyakumari_sunrise_view_PC_MurugaNandu.jpg",
    "credit": "MurugaNandu & Shree Nandan",
    "license": "CC BY-SA 4.0"
  },
  "vivekananda-rock": {
    "title": "Kanyakumari rock memorial",
    "src": "assets/photos/vivekananda-rock.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Kanyakumari_rock_memorial.jpg/1280px-Kanyakumari_rock_memorial.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Kanyakumari_rock_memorial.jpg",
    "credit": "Abhignya simhachalam",
    "license": "CC BY-SA 4.0"
  },
  "thiruvalluvar-dusk": {
    "title": "Indian Temple at dusk Thiruvalluvar Statue",
    "src": "assets/photos/thiruvalluvar-dusk.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Indian_Temple_at_dusk_Thiruvalluvar_Statue.jpg/1280px-Indian_Temple_at_dusk_Thiruvalluvar_Statue.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Indian_Temple_at_dusk_Thiruvalluvar_Statue.jpg",
    "credit": "PKharote",
    "license": "CC BY-SA 4.0"
  },
  "thiruvalluvar-sunrise": {
    "title": "Kanyakumari - Thiruvalluvar statue - Sun rise",
    "src": "assets/photos/thiruvalluvar-sunrise.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Kanyakumari_-_Thiruvalluvar_statue_-_Sun_rise.jpg/1280px-Kanyakumari_-_Thiruvalluvar_statue_-_Sun_rise.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Kanyakumari_-_Thiruvalluvar_statue_-_Sun_rise.jpg",
    "credit": "senthilkumar rengasamy",
    "license": "CC BY-SA 4.0"
  },
  "gandhi-mandapam": {
    "title": "GandhiMandapam Kanyakumari",
    "src": "assets/photos/gandhi-mandapam.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/GandhiMandapam_Kanyakumari.jpg/1280px-GandhiMandapam_Kanyakumari.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:GandhiMandapam_Kanyakumari.jpg",
    "credit": "Arunpnair 787",
    "license": "CC BY-SA 4.0"
  },
  "kanyakumari-temple": {
    "title": "A view of Kumariamman temple and Indian ocean.JPG",
    "src": "assets/photos/kanyakumari-temple.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/A_view_of_Kumariamman_temple_and_Indian_ocean.JPG/1280px-A_view_of_Kumariamman_temple_and_Indian_ocean.JPG",
    "page": "https://commons.wikimedia.org/wiki/File:A_view_of_Kumariamman_temple_and_Indian_ocean.JPG",
    "credit": "Parvathisri",
    "license": "CC BY-SA 3.0",
    "wide": false
  },
  "padmanabhapuram-palace": {
    "title": "Padmanabhapuram Palace 1",
    "src": "assets/photos/padmanabhapuram-palace.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Padmanabhapuram_Palace_1.jpg/1280px-Padmanabhapuram_Palace_1.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Padmanabhapuram_Palace_1.jpg",
    "credit": "Aviatorjk",
    "license": "CC BY-SA 3.0"
  },
  "padmanabhapuram-courtyard": {
    "title": "Interior Courtyard Padmanabhapuram Palace Mar24 A7C 10143",
    "src": "assets/photos/padmanabhapuram-courtyard.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Interior_Courtyard_Padmanabhapuram_Palace_Mar24_A7C_10143.jpg/1280px-Interior_Courtyard_Padmanabhapuram_Palace_Mar24_A7C_10143.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Interior_Courtyard_Padmanabhapuram_Palace_Mar24_A7C_10143.jpg",
    "credit": "Wikimedia Commons contributor",
    "license": "CC BY-SA 4.0"
  },
  "padmanabhapuram-clocktower": {
    "title": "Padmanabhapuram Clock Tower",
    "src": "assets/photos/padmanabhapuram-clocktower.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Padmanabhapuram_Clock_Tower.jpg/1280px-Padmanabhapuram_Clock_Tower.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Padmanabhapuram_Clock_Tower.jpg",
    "credit": "Shishirdasika",
    "license": "CC BY-SA 4.0"
  },
  "suchindram-temple": {
    "title": "Suchindram Thanumalayan Temple 2014 (26)",
    "src": "assets/photos/suchindram-temple.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Suchindram_Thanumalayan_Temple_2014_%2826%29.jpg/1280px-Suchindram_Thanumalayan_Temple_2014_%2826%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Suchindram_Thanumalayan_Temple_2014_(26).jpg",
    "credit": "Vinayaraj",
    "license": "CC BY-SA 4.0"
  },
  "poovar": {
    "title": "Poovar Island backwaters",
    "src": "assets/photos/poovar.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Poovar_Kerala.jpg/1280px-Poovar_Kerala.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Poovar_Kerala.jpg",
    "credit": "Midhun Subhash",
    "license": "CC0"
  },
  "poovar-mangroves": {
    "title": "Mangrove forests in the way to poovar",
    "src": "assets/photos/poovar-mangroves.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Mangrove_forests_in_the_way_to_poovar.jpg/1280px-Mangrove_forests_in_the_way_to_poovar.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Mangrove_forests_in_the_way_to_poovar.jpg",
    "credit": "Saisumanth532",
    "license": "CC BY-SA 4.0"
  },
  "poovar-boats": {
    "title": "Boats at Poovar Island",
    "src": "assets/photos/poovar-boats.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Boats_at_Poovar_Island.jpg/1280px-Boats_at_Poovar_Island.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Boats_at_Poovar_Island.jpg",
    "credit": "Bliss Vallabhassery",
    "license": "CC BY-SA 4.0"
  },
  "poovar-beach": {
    "title": "Puvar 20080220-1.jpg",
    "src": "assets/photos/poovar-beach.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Puvar_20080220-1.jpg/1280px-Puvar_20080220-1.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Puvar_20080220-1.jpg",
    "credit": "Hans A. Rosbach",
    "license": "CC BY-SA 3.0",
    "wide": false
  },
  "kuthiramalika": {
    "title": "Kuthiramalika and around - sautvmcc2k26 (13).jpg",
    "src": "assets/photos/kuthiramalika.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Kuthiramalika_and_around_-_sautvmcc2k26_%2813%29.jpg/1280px-Kuthiramalika_and_around_-_sautvmcc2k26_%2813%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Kuthiramalika_and_around_-_sautvmcc2k26_(13).jpg",
    "credit": "Vinayaraj",
    "license": "CC BY-SA 4.0",
    "wide": false
  },
  "napier-museum": {
    "title": "Napier Museum Trivandrum Kerala India.jpg",
    "src": "assets/photos/napier-museum.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Napier_Museum_Trivandrum_Kerala_India.jpg/1280px-Napier_Museum_Trivandrum_Kerala_India.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Napier_Museum_Trivandrum_Kerala_India.jpg",
    "credit": "Hirumon",
    "license": "CC BY 3.0",
    "wide": false
  },
  "padmanabhaswamy": {
    "title": "Padmanabhaswamy Temple Thiruvananthapuram",
    "src": "assets/photos/padmanabhaswamy.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Padmanabhaswamy_Temple_Thiruvananthapuram.jpg/1280px-Padmanabhaswamy_Temple_Thiruvananthapuram.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Padmanabhaswamy_Temple_Thiruvananthapuram.jpg",
    "credit": "Shishirdasika",
    "license": "CC BY-SA 4.0"
  },
  "padmanabhaswamy-gopuram": {
    "title": "Sree Padmanabhaswamy temple 01",
    "src": "assets/photos/padmanabhaswamy-gopuram.jpg",
    "remote": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Sree_Padmanabhaswamy_temple_01.jpg/1280px-Sree_Padmanabhaswamy_temple_01.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Sree_Padmanabhaswamy_temple_01.jpg",
    "credit": "Rahulrnath001",
    "license": "CC BY-SA 4.0"
  }
};
