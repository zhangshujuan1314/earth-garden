import re

mapping = {
    'amazon-victoria': 'Victoria_amazonica',
    'brazilwood': 'Paubrasilia_echinata',
    'ceiba': 'Ceiba_pentandra',
    'baobab': 'Adansonia_digitata',
    'acacia-serengeti': 'Vachellia_tortilis',
    'welwitschia': 'Welwitschia',
    'african-mangrove': 'Rhizophora_mucronata',
    'rafflesia': 'Rafflesia_arnoldii',
    'sakura': 'Prunus_yedoensis',
    'ginkgo': 'Ginkgo_biloba',
    'bamboo': 'Phyllostachys_edulis',
    'teak': 'Tectona_grandis',
    'sundarbans-mangrove': 'Heritiera_fomes',
    'edelweiss-himalaya': 'Saussurea',
    'eucalyptus': 'Eucalyptus_regnans',
    'boab': 'Adansonia_gregorii',
    'silver-fern': 'Cyathea_dealbata',
    'sequoia': 'Sequoiadendron_giganteum',
    'saguaro': 'Saguaro',
    'maple': 'Acer_saccharum',
    'redwood': 'Sequoia_sempervirens',
    'everglades-cypress': 'Taxodium_distichum',
    'olive': 'Olive',
    'edelweiss-alps': 'Leontopodium_nivale',
    'oak': 'Quercus_robur',
    'lavender': 'Lavandula_angustifolia',
    'finnish-spruce': 'Picea_abies',
    'arctic-willow': 'Salix_arctica',
    'reindeer-lichen': 'Cladonia_rangiferina',
    'siberian-larch': 'Larix_sibirica',
    'date-palm': 'Date_palm',
    'neem': 'Azadirachta_indica',
    'banyan': 'Ficus_benghalensis',
    'rafflesia-borneo': 'Nepenthes_rajah',
    'orquidea': 'Vanilla_planifolia',
}

with open('src/data/plants.ts', 'r', encoding='utf-8') as f:
    content = f.read()

matched = 0
for species_id, wiki in mapping.items():
    pattern = r"(id: '" + re.escape(species_id) + r"',\s*\n\s*name: '[^']+',\s*\n\s*scientificName: '[^']+',\s*\n\s*region: '[^']+',\s*\n\s*continent: '[^']+',\s*\n\s*lat: [^,]+,\s*\n\s*lng: [^,]+,\s*\n\s*biome: '[^']+',\s*\n\s*baseTemp: [^,]+,\s*\n\s*color: '[^']+',)"
    replacement = r"\1\n    type: 'plant' as const,\n    wikiTitle: '" + wiki + "',"
    new_content = re.sub(pattern, replacement, content)
    if new_content != content:
        matched += 1
    else:
        print(f"WARN: no match for {species_id}")
    content = new_content

with open('src/data/plants.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print(f"done, matched {matched}/{len(mapping)}")
