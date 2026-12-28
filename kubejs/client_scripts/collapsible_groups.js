CGEvents.groups(event => {
  event.source('craftmine:color_variants', source => {
    let colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
    let families = [
      'betterend:hydralux_petal_block_COLOR',
      'betterend:iron_bulb_lantern_COLOR',
      'betterend:terminite_bulb_lantern_COLOR',
      'betterend:thallasium_bulb_lantern_COLOR',
      'chipped:arched_COLOR_stained_glass_pane_pillar',
      'chipped:arched_COLOR_stained_glass_pillar',
      'chipped:barky_COLOR_carpet',
      'chipped:barky_COLOR_wool',
      'chipped:blocky_COLOR_carpet',
      'chipped:blocky_COLOR_wool',
      'chipped:bolted_COLOR_concrete',
      'chipped:bundled_COLOR_carpet',
      'chipped:bundled_COLOR_wool',
      'chipped:chiseled_COLOR_terracotta',
      'chipped:circular_COLOR_stained_glass',
      'chipped:circular_COLOR_stained_glass_pane',
      'chipped:circular_COLOR_terracotta',
      'chipped:COLOR_concrete_bricks',
      'chipped:COLOR_concrete_panel',
      'chipped:COLOR_concrete_pillar',
      'chipped:COLOR_concrete_tiles',
      'chipped:COLOR_glazed_terracotta_pillar_sides',
      'chipped:COLOR_glazed_terracotta_pillar_top',
      'chipped:COLOR_glazed_terracotta_smooth_tiles',
      'chipped:COLOR_glazed_terracotta_tiles',
      'chipped:COLOR_terracotta_bricks',
      'chipped:COLOR_terracotta_column',
      'chipped:COLOR_terracotta_pillar',
      'chipped:COLOR_terracotta_tile',
      'chipped:COLOR_terracotta_tiles',
      'chipped:cornered_COLOR_carpet',
      'chipped:cornered_COLOR_wool',
      'chipped:crafted_COLOR_carpet',
      'chipped:crafted_COLOR_wool',
      'chipped:creeper_COLOR_concrete',
      'chipped:cross_haired_COLOR_carpet',
      'chipped:cross_haired_COLOR_wool',
      'chipped:crossed_COLOR_terracotta',
      'chipped:cubed_COLOR_carpet',
      'chipped:cubed_COLOR_wool',
      'chipped:curled_COLOR_terracotta',
      'chipped:cut_COLOR_terracotta',
      'chipped:decorated_COLOR_glazed_terracotta',
      'chipped:decorated_COLOR_terracotta',
      'chipped:fancy_COLOR_stained_glass',
      'chipped:fancy_COLOR_stained_glass_pane',
      'chipped:grid_COLOR_concrete',
      'chipped:grill_COLOR_concrete',
      'chipped:harsh_quilted_COLOR_carpet',
      'chipped:harsh_quilted_COLOR_wool',
      'chipped:hazard_COLOR_concrete',
      'chipped:hexagonical_COLOR_glazed_terracotta',
      'chipped:hexagonical_COLOR_terracotta',
      'chipped:inscribed_COLOR_terracotta',
      'chipped:knitted_COLOR_carpet',
      'chipped:knitted_COLOR_wool',
      'chipped:large_diamond_COLOR_stained_glass',
      'chipped:large_diamond_COLOR_stained_glass_pane',
      'chipped:layered_COLOR_terracotta',
      'chipped:minimized_COLOR_glazed_terracotta',
      'chipped:mosaic_COLOR_concrete',
      'chipped:ornate_COLOR_stained_glass',
      'chipped:ornate_COLOR_stained_glass_pane',
      'chipped:patched_COLOR_carpet',
      'chipped:patched_COLOR_wool',
      'chipped:paved_COLOR_glazed_terracotta',
      'chipped:pegged_COLOR_concrete',
      'chipped:railed_COLOR_concrete',
      'chipped:raster_COLOR_stained_glass',
      'chipped:raster_COLOR_stained_glass_pane',
      'chipped:rectangle_COLOR_carpet',
      'chipped:rectangle_COLOR_wool',
      'chipped:reinforced_COLOR_concrete',
      'chipped:ribbled_COLOR_carpet',
      'chipped:ribbled_COLOR_wool',
      'chipped:rusted_COLOR_concrete',
      'chipped:scaled_COLOR_carpet',
      'chipped:scaled_COLOR_wool',
      'chipped:shrunken_COLOR_glazed_terracotta',
      'chipped:small_COLOR_stained_glass',
      'chipped:small_COLOR_stained_glass_pane',
      'chipped:small_COLOR_terracotta_tiles',
      'chipped:smooth_COLOR_concrete',
      'chipped:soft_COLOR_carpet',
      'chipped:soft_COLOR_wool',
      'chipped:square_COLOR_stained_glass',
      'chipped:square_COLOR_stained_glass_pane',
      'chipped:stacked_COLOR_concrete',
      'chipped:starry_COLOR_glazed_terracotta',
      'chipped:starry_COLOR_terracotta',
      'chipped:stop_COLOR_concrete',
      'chipped:stringed_COLOR_carpet',
      'chipped:stringed_COLOR_wool',
      'chipped:striped_COLOR_concrete',
      'chipped:tiled_COLOR_carpet',
      'chipped:tiled_COLOR_stained_glass',
      'chipped:tiled_COLOR_stained_glass_pane',
      'chipped:tiled_COLOR_wool',
      'chipped:triangular_COLOR_terracotta',
      'chipped:tripped_COLOR_carpet',
      'chipped:tripped_COLOR_wool',
      'chipped:vertical_stiped_COLOR_stained_glass',
      'chipped:vertical_stiped_COLOR_stained_glass_pane',
      'chipped:warning_COLOR_concrete',
      'chipped:waved_COLOR_glazed_terracotta',
      'chipped:wickered_COLOR_carpet',
      'chipped:wickered_COLOR_wool',
      'chipped:windmill_COLOR_carpet',
      'chipped:windmill_COLOR_wool',
      'chipped:wired_COLOR_concrete',
      'chipped:woved_COLOR_carpet',
      'chipped:woved_COLOR_wool',
      'chipped:woven_COLOR_stained_glass',
      'chipped:woven_COLOR_stained_glass_pane',
      'create:COLOR_postbox',
      'create:COLOR_seat',
      'create:COLOR_table_cloth',
      'create:COLOR_valve_handle',
      'createdeco:COLOR_shipping_container',
      'farmersdelight:COLOR_canvas_sign',
      'farmersdelight:COLOR_hanging_canvas_sign',
      'interiors:COLOR_chair',
      'interiors:COLOR_cushion',
      'interiors:COLOR_floor_chair',
      'quark:COLOR_shard',
      'quark:COLOR_shingles'
    ]

    for (let family of families) {
      let itemFilters = colors.map(color => source.itemId(family.replace('COLOR', color)))
      let groupPath = family.replace(':', '_').replace('COLOR', 'colors')
      let groupName = family.replace(':', ' ').replace('COLOR', 'colored').replace(/_/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase())
      source.add('craftmine:color_' + groupPath, groupName, source.any(itemFilters))
    }
  })

  event.source('craftmine:copper', source => {
    let oxidationStages = ['', 'exposed_', 'weathered_', 'oxidized_', 'waxed_', 'waxed_exposed_', 'waxed_weathered_', 'waxed_oxidized_']
    let copperForms = ['chiseled_copper', 'copper_bulb', 'copper_door', 'copper_grate', 'copper_trapdoor', 'cut_copper', 'cut_copper_slab', 'cut_copper_stairs']
    let copperIds = ['minecraft:copper_block', 'minecraft:exposed_copper', 'minecraft:weathered_copper', 'minecraft:oxidized_copper', 'minecraft:waxed_copper_block', 'minecraft:waxed_exposed_copper', 'minecraft:waxed_weathered_copper', 'minecraft:waxed_oxidized_copper']

    for (let stage of oxidationStages) {
      for (let form of copperForms) {
        copperIds.push('minecraft:' + stage + form)
      }
    }

    for (let stage of oxidationStages) {
      copperIds.push('create:' + stage + 'copper_shingles')
      copperIds.push('create:' + stage + 'copper_shingle_slab')
      copperIds.push('create:' + stage + 'copper_shingle_stairs')
      copperIds.push('create:' + stage + 'copper_tiles')
      copperIds.push('create:' + stage + 'copper_tile_slab')
      copperIds.push('create:' + stage + 'copper_tile_stairs')
      copperIds.push('quark:' + stage + 'cut_copper_vertical_slab')
    }

    let chippedCopperStyles = ['ancient', 'chipped', 'embossed', 'engraved', 'layered', 'plated', 'pressed', 'reinforced', 'sheet', 'stacked']
    let chippedCopperStages = ['copper_block', 'exposed_copper', 'weathered_copper', 'oxidized_copper']
    for (let style of chippedCopperStyles) {
      for (let stage of chippedCopperStages) {
        copperIds.push('chipped:' + style + '_waxed_' + stage)
      }
    }

    source.add('craftmine:copper_weathering', 'Copper Weathering Stages', source.any(copperIds.map(id => source.itemId(id))))
  })

  event.source('craftmine:collections', source => {
    source.add('craftmine:pottery_sherds', 'Pottery Sherds', source.any([
      source.itemId('minecraft:angler_pottery_sherd'),
      source.itemId('minecraft:archer_pottery_sherd'),
      source.itemId('minecraft:arms_up_pottery_sherd'),
      source.itemId('minecraft:blade_pottery_sherd'),
      source.itemId('minecraft:brewer_pottery_sherd'),
      source.itemId('minecraft:burn_pottery_sherd'),
      source.itemId('minecraft:danger_pottery_sherd'),
      source.itemId('minecraft:explorer_pottery_sherd'),
      source.itemId('minecraft:flow_pottery_sherd'),
      source.itemId('minecraft:friend_pottery_sherd'),
      source.itemId('minecraft:guster_pottery_sherd'),
      source.itemId('minecraft:heart_pottery_sherd'),
      source.itemId('minecraft:heartbreak_pottery_sherd'),
      source.itemId('minecraft:howl_pottery_sherd'),
      source.itemId('minecraft:miner_pottery_sherd'),
      source.itemId('minecraft:mourner_pottery_sherd'),
      source.itemId('minecraft:plenty_pottery_sherd'),
      source.itemId('minecraft:prize_pottery_sherd'),
      source.itemId('minecraft:scrape_pottery_sherd'),
      source.itemId('minecraft:sheaf_pottery_sherd'),
      source.itemId('minecraft:shelter_pottery_sherd'),
      source.itemId('minecraft:skull_pottery_sherd'),
      source.itemId('minecraft:snort_pottery_sherd')
    ]))
  })

  event.source('craftmine:quills', source => {
    source.add('craftmine:pathfinders_quill', "Pathfinder's Quill", source.itemId('quark:pathfinders_quill'))
  })

  event.source('craftmine:tomes', source => {
    source.add('craftmine:ancient_tome', 'Ancient Tome', source.itemId('quark:ancient_tome'))
  })

  event.source('craftmine:creatures', source => {
    source.add('craftmine:spawn_eggs', 'Spawn Eggs', source.any([
      source.itemId('alexsmobs:spawn_egg_alligator_snapping_turtle'),
      source.itemId('alexsmobs:spawn_egg_anaconda'),
      source.itemId('alexsmobs:spawn_egg_anteater'),
      source.itemId('alexsmobs:spawn_egg_bald_eagle'),
      source.itemId('alexsmobs:spawn_egg_banana_slug'),
      source.itemId('alexsmobs:spawn_egg_bison'),
      source.itemId('alexsmobs:spawn_egg_blobfish'),
      source.itemId('alexsmobs:spawn_egg_blue_jay'),
      source.itemId('alexsmobs:spawn_egg_bone_serpent'),
      source.itemId('alexsmobs:spawn_egg_bunfungus'),
      source.itemId('alexsmobs:spawn_egg_cachalot_whale'),
      source.itemId('alexsmobs:spawn_egg_caiman'),
      source.itemId('alexsmobs:spawn_egg_capuchin_monkey'),
      source.itemId('alexsmobs:spawn_egg_catfish'),
      source.itemId('alexsmobs:spawn_egg_centipede'),
      source.itemId('alexsmobs:spawn_egg_cockroach'),
      source.itemId('alexsmobs:spawn_egg_comb_jelly'),
      source.itemId('alexsmobs:spawn_egg_cosmaw'),
      source.itemId('alexsmobs:spawn_egg_cosmic_cod'),
      source.itemId('alexsmobs:spawn_egg_crimson_mosquito'),
      source.itemId('alexsmobs:spawn_egg_crocodile'),
      source.itemId('alexsmobs:spawn_egg_crow'),
      source.itemId('alexsmobs:spawn_egg_devils_hole_pupfish'),
      source.itemId('alexsmobs:spawn_egg_dropbear'),
      source.itemId('alexsmobs:spawn_egg_elephant'),
      source.itemId('alexsmobs:spawn_egg_emu'),
      source.itemId('alexsmobs:spawn_egg_endergrade'),
      source.itemId('alexsmobs:spawn_egg_enderiophage'),
      source.itemId('alexsmobs:spawn_egg_farseer'),
      source.itemId('alexsmobs:spawn_egg_flutter'),
      source.itemId('alexsmobs:spawn_egg_fly'),
      source.itemId('alexsmobs:spawn_egg_flying_fish'),
      source.itemId('alexsmobs:spawn_egg_frilled_shark'),
      source.itemId('alexsmobs:spawn_egg_froststalker'),
      source.itemId('alexsmobs:spawn_egg_gazelle'),
      source.itemId('alexsmobs:spawn_egg_gelada_monkey'),
      source.itemId('alexsmobs:spawn_egg_giant_squid'),
      source.itemId('alexsmobs:spawn_egg_gorilla'),
      source.itemId('alexsmobs:spawn_egg_grizzly_bear'),
      source.itemId('alexsmobs:spawn_egg_guster'),
      source.itemId('alexsmobs:spawn_egg_hammerhead_shark'),
      source.itemId('alexsmobs:spawn_egg_hummingbird'),
      source.itemId('alexsmobs:spawn_egg_jerboa'),
      source.itemId('alexsmobs:spawn_egg_kangaroo'),
      source.itemId('alexsmobs:spawn_egg_komodo_dragon'),
      source.itemId('alexsmobs:spawn_egg_laviathan'),
      source.itemId('alexsmobs:spawn_egg_leafcutter_ant'),
      source.itemId('alexsmobs:spawn_egg_lobster'),
      source.itemId('alexsmobs:spawn_egg_maned_wolf'),
      source.itemId('alexsmobs:spawn_egg_mantis_shrimp'),
      source.itemId('alexsmobs:spawn_egg_mimic_octopus'),
      source.itemId('alexsmobs:spawn_egg_mimicube'),
      source.itemId('alexsmobs:spawn_egg_moose'),
      source.itemId('alexsmobs:spawn_egg_mudskipper'),
      source.itemId('alexsmobs:spawn_egg_mungus'),
      source.itemId('alexsmobs:spawn_egg_murmur'),
      source.itemId('alexsmobs:spawn_egg_orca'),
      source.itemId('alexsmobs:spawn_egg_platypus'),
      source.itemId('alexsmobs:spawn_egg_potoo'),
      source.itemId('alexsmobs:spawn_egg_raccoon'),
      source.itemId('alexsmobs:spawn_egg_rain_frog'),
      source.itemId('alexsmobs:spawn_egg_rattlesnake'),
      source.itemId('alexsmobs:spawn_egg_rhinoceros'),
      source.itemId('alexsmobs:spawn_egg_roadrunner'),
      source.itemId('alexsmobs:spawn_egg_rocky_roller'),
      source.itemId('alexsmobs:spawn_egg_seagull'),
      source.itemId('alexsmobs:spawn_egg_seal'),
      source.itemId('alexsmobs:spawn_egg_shoebill'),
      source.itemId('alexsmobs:spawn_egg_skelewag'),
      source.itemId('alexsmobs:spawn_egg_skreecher'),
      source.itemId('alexsmobs:spawn_egg_skunk'),
      source.itemId('alexsmobs:spawn_egg_snow_leopard'),
      source.itemId('alexsmobs:spawn_egg_soul_vulture'),
      source.itemId('alexsmobs:spawn_egg_spectre'),
      source.itemId('alexsmobs:spawn_egg_straddler'),
      source.itemId('alexsmobs:spawn_egg_stradpole'),
      source.itemId('alexsmobs:spawn_egg_sugar_glider'),
      source.itemId('alexsmobs:spawn_egg_sunbird'),
      source.itemId('alexsmobs:spawn_egg_tarantula_hawk'),
      source.itemId('alexsmobs:spawn_egg_tasmanian_devil'),
      source.itemId('alexsmobs:spawn_egg_terrapin'),
      source.itemId('alexsmobs:spawn_egg_tiger'),
      source.itemId('alexsmobs:spawn_egg_toucan'),
      source.itemId('alexsmobs:spawn_egg_triops'),
      source.itemId('alexsmobs:spawn_egg_tusklin'),
      source.itemId('alexsmobs:spawn_egg_underminer'),
      source.itemId('alexsmobs:spawn_egg_void_worm'),
      source.itemId('alexsmobs:spawn_egg_warped_mosco'),
      source.itemId('alexsmobs:spawn_egg_warped_toad'),
      source.itemId('betterend:spawn_egg_cubozoa'),
      source.itemId('betterend:spawn_egg_dragonfly'),
      source.itemId('betterend:spawn_egg_end_fish'),
      source.itemId('betterend:spawn_egg_end_slime'),
      source.itemId('betterend:spawn_egg_shadow_walker'),
      source.itemId('betterend:spawn_egg_silk_moth'),
      source.itemId('minecraft:allay_spawn_egg'),
      source.itemId('minecraft:armadillo_spawn_egg'),
      source.itemId('minecraft:axolotl_spawn_egg'),
      source.itemId('minecraft:bat_spawn_egg'),
      source.itemId('minecraft:bee_spawn_egg'),
      source.itemId('minecraft:blaze_spawn_egg'),
      source.itemId('minecraft:bogged_spawn_egg'),
      source.itemId('minecraft:breeze_spawn_egg'),
      source.itemId('minecraft:camel_spawn_egg'),
      source.itemId('minecraft:cat_spawn_egg'),
      source.itemId('minecraft:cave_spider_spawn_egg'),
      source.itemId('minecraft:chicken_spawn_egg'),
      source.itemId('minecraft:cod_spawn_egg'),
      source.itemId('minecraft:cow_spawn_egg'),
      source.itemId('minecraft:creeper_spawn_egg'),
      source.itemId('minecraft:dolphin_spawn_egg'),
      source.itemId('minecraft:donkey_spawn_egg'),
      source.itemId('minecraft:drowned_spawn_egg'),
      source.itemId('minecraft:elder_guardian_spawn_egg'),
      source.itemId('minecraft:ender_dragon_spawn_egg'),
      source.itemId('minecraft:enderman_spawn_egg'),
      source.itemId('minecraft:endermite_spawn_egg'),
      source.itemId('minecraft:evoker_spawn_egg'),
      source.itemId('minecraft:fox_spawn_egg'),
      source.itemId('minecraft:frog_spawn_egg'),
      source.itemId('minecraft:ghast_spawn_egg'),
      source.itemId('minecraft:glow_squid_spawn_egg'),
      source.itemId('minecraft:goat_spawn_egg'),
      source.itemId('minecraft:guardian_spawn_egg'),
      source.itemId('minecraft:hoglin_spawn_egg'),
      source.itemId('minecraft:horse_spawn_egg'),
      source.itemId('minecraft:husk_spawn_egg'),
      source.itemId('minecraft:iron_golem_spawn_egg'),
      source.itemId('minecraft:llama_spawn_egg'),
      source.itemId('minecraft:magma_cube_spawn_egg'),
      source.itemId('minecraft:mooshroom_spawn_egg'),
      source.itemId('minecraft:mule_spawn_egg'),
      source.itemId('minecraft:ocelot_spawn_egg'),
      source.itemId('minecraft:panda_spawn_egg'),
      source.itemId('minecraft:parrot_spawn_egg'),
      source.itemId('minecraft:phantom_spawn_egg'),
      source.itemId('minecraft:pig_spawn_egg'),
      source.itemId('minecraft:piglin_brute_spawn_egg'),
      source.itemId('minecraft:piglin_spawn_egg'),
      source.itemId('minecraft:pillager_spawn_egg'),
      source.itemId('minecraft:polar_bear_spawn_egg'),
      source.itemId('minecraft:pufferfish_spawn_egg'),
      source.itemId('minecraft:rabbit_spawn_egg'),
      source.itemId('minecraft:ravager_spawn_egg'),
      source.itemId('minecraft:salmon_spawn_egg'),
      source.itemId('minecraft:sheep_spawn_egg'),
      source.itemId('minecraft:shulker_spawn_egg'),
      source.itemId('minecraft:silverfish_spawn_egg'),
      source.itemId('minecraft:skeleton_horse_spawn_egg'),
      source.itemId('minecraft:skeleton_spawn_egg'),
      source.itemId('minecraft:slime_spawn_egg'),
      source.itemId('minecraft:sniffer_spawn_egg'),
      source.itemId('minecraft:snow_golem_spawn_egg'),
      source.itemId('minecraft:spider_spawn_egg'),
      source.itemId('minecraft:squid_spawn_egg'),
      source.itemId('minecraft:stray_spawn_egg'),
      source.itemId('minecraft:strider_spawn_egg'),
      source.itemId('minecraft:tadpole_spawn_egg'),
      source.itemId('minecraft:trader_llama_spawn_egg'),
      source.itemId('minecraft:tropical_fish_spawn_egg'),
      source.itemId('minecraft:turtle_spawn_egg'),
      source.itemId('minecraft:vex_spawn_egg'),
      source.itemId('minecraft:villager_spawn_egg'),
      source.itemId('minecraft:vindicator_spawn_egg'),
      source.itemId('minecraft:wandering_trader_spawn_egg'),
      source.itemId('minecraft:warden_spawn_egg'),
      source.itemId('minecraft:witch_spawn_egg'),
      source.itemId('minecraft:wither_skeleton_spawn_egg'),
      source.itemId('minecraft:wither_spawn_egg'),
      source.itemId('minecraft:wolf_spawn_egg'),
      source.itemId('minecraft:zoglin_spawn_egg'),
      source.itemId('minecraft:zombie_horse_spawn_egg'),
      source.itemId('minecraft:zombie_spawn_egg'),
      source.itemId('minecraft:zombie_villager_spawn_egg'),
      source.itemId('minecraft:zombified_piglin_spawn_egg'),
      source.itemId('quark:crab_spawn_egg'),
      source.itemId('quark:forgotten_spawn_egg'),
      source.itemId('quark:foxhound_spawn_egg'),
      source.itemId('quark:shiba_spawn_egg'),
      source.itemId('quark:stoneling_spawn_egg'),
      source.itemId('quark:toretoise_spawn_egg'),
      source.itemId('quark:wraith_spawn_egg')
    ]))
    source.add('craftmine:parrot_eggs', 'Parrot Eggs', source.any([
      source.itemId('quark:egg_parrot_blue'),
      source.itemId('quark:egg_parrot_gray'),
      source.itemId('quark:egg_parrot_green'),
      source.itemId('quark:egg_parrot_red_blue'),
      source.itemId('quark:egg_parrot_yellow_blue')
    ]))
    source.add('craftmine:horns', 'Horns', source.any([
      source.itemId('alexsmobs:froststalker_horn'),
      source.itemId('alexsmobs:gazelle_horn'),
      source.itemId('minecraft:goat_horn')
    ]))
  })

  event.source('craftmine:createdeco', source => {
    source.add('craftmine:createdeco_placards', 'Create Deco Placards', source.itemTag('createdeco:placards'))
    source.add('craftmine:createdeco_bars', 'Create Deco Bars', source.any([
      source.itemId('createdeco:andesite_bars'),
      source.itemId('createdeco:andesite_bars_overlay'),
      source.itemId('createdeco:brass_bars'),
      source.itemId('createdeco:brass_bars_overlay'),
      source.itemId('createdeco:copper_bars'),
      source.itemId('createdeco:copper_bars_overlay'),
      source.itemId('createdeco:industrial_iron_bars'),
      source.itemId('createdeco:industrial_iron_bars_overlay'),
      source.itemId('createdeco:iron_bars_overlay'),
      source.itemId('createdeco:zinc_bars'),
      source.itemId('createdeco:zinc_bars_overlay')
    ]))
    source.add('craftmine:createdeco_decals', 'Create Deco Decals', source.any([
      source.itemId('createdeco:decal_creeper'),
      source.itemId('createdeco:decal_cross'),
      source.itemId('createdeco:decal_down'),
      source.itemId('createdeco:decal_down_left'),
      source.itemId('createdeco:decal_down_right'),
      source.itemId('createdeco:decal_electrical'),
      source.itemId('createdeco:decal_fire'),
      source.itemId('createdeco:decal_fire_diamond'),
      source.itemId('createdeco:decal_flow'),
      source.itemId('createdeco:decal_fluid'),
      source.itemId('createdeco:decal_ice'),
      source.itemId('createdeco:decal_left'),
      source.itemId('createdeco:decal_no_entry'),
      source.itemId('createdeco:decal_radioactive'),
      source.itemId('createdeco:decal_right'),
      source.itemId('createdeco:decal_skull'),
      source.itemId('createdeco:decal_top_left'),
      source.itemId('createdeco:decal_top_right'),
      source.itemId('createdeco:decal_up'),
      source.itemId('createdeco:decal_warning')
    ]))
    let createdecoMetals = ['andesite', 'brass', 'copper', 'industrial_iron', 'iron', 'zinc']
    let createdecoFamilies = [
      ['mesh_fence', 'Create Deco Fences'],
      ['catwalk', 'Create Deco Catwalks'],
      ['catwalk_railing', 'Create Deco Catwalk Railings'],
      ['catwalk_stairs', 'Create Deco Catwalk Stairs'],
      ['hull', 'Create Deco Hulls'],
      ['support', 'Create Deco Supports'],
      ['support_wedge', 'Create Deco Support Wedges'],
      ['sheet_metal', 'Create Deco Sheet Metals']
    ]
    for (let family of createdecoFamilies) {
      let familyIds = createdecoMetals.map(metal => source.itemId('createdeco:' + metal + '_' + family[0]))
      let groupId = 'craftmine:createdeco_' + family[0]
      source.add(groupId, family[1], source.any(familyIds))
    }
    let brickColors = ['blue', 'dean', 'dusk', 'pearl', 'red', 'scarlet', 'umber', 'verdant']
    let brickStyles = ['', 'cracked_', 'corner_', 'long_', 'mossy_', 'short_', 'tiled_']
    let brickForms = ['bricks', 'brick_slab', 'brick_stairs', 'brick_wall']
    for (let color of brickColors) {
      let brickIds = []
      for (let style of brickStyles) {
        if (color === 'red' && style === '') continue
        for (let form of brickForms) {
          brickIds.push('createdeco:' + style + color + '_' + form)
        }
      }
      let colorName = color.charAt(0).toUpperCase() + color.slice(1)
      source.add('craftmine:createdeco_' + color + '_bricks', 'Create Deco ' + colorName + ' Bricks', source.any(brickIds.map(id => source.itemId(id))))
    }
  })

  event.source('craftmine:claims', source => {
    source.add('craftmine:bonus_claims', 'Bonus Claims and Forceloads', source.any([
      source.itemId('opacbonusclaims:common_claim'),
      source.itemId('opacbonusclaims:common_forceload'),
      source.itemId('opacbonusclaims:uncommon_claim'),
      source.itemId('opacbonusclaims:uncommon_forceload'),
      source.itemId('opacbonusclaims:rare_claim'),
      source.itemId('opacbonusclaims:rare_forceload'),
      source.itemId('opacbonusclaims:epic_claim'),
      source.itemId('opacbonusclaims:epic_forceload')
    ]))
  })

  event.source('craftmine:railway_parts', source => {
    source.add('craftmine:bellsandwhistles_pilots', 'Bells and Whistles Pilots', source.any([
      source.itemId('bellsandwhistles:andesite_pilot'),
      source.itemId('bellsandwhistles:brass_pilot'),
      source.itemId('bellsandwhistles:copper_pilot'),
      source.itemId('bellsandwhistles:metal_pilot'),
      source.itemId('bellsandwhistles:polished_andesite_pilot'),
      source.itemId('bellsandwhistles:polished_asurine_pilot'),
      source.itemId('bellsandwhistles:polished_calcite_pilot'),
      source.itemId('bellsandwhistles:polished_crimsite_pilot'),
      source.itemId('bellsandwhistles:polished_deepslate_pilot'),
      source.itemId('bellsandwhistles:polished_diorite_pilot'),
      source.itemId('bellsandwhistles:polished_dripstone_pilot'),
      source.itemId('bellsandwhistles:polished_granite_pilot'),
      source.itemId('bellsandwhistles:polished_limestone_pilot'),
      source.itemId('bellsandwhistles:polished_ochrum_pilot'),
      source.itemId('bellsandwhistles:polished_scorchia_pilot'),
      source.itemId('bellsandwhistles:polished_scoria_pilot'),
      source.itemId('bellsandwhistles:polished_tuff_pilot'),
      source.itemId('bellsandwhistles:polished_veridium_pilot')
    ]))
    source.add('craftmine:metro_casings', 'Metro Casings', source.any([
      source.itemId('bellsandwhistles:metro_casing'),
      source.itemId('bellsandwhistles:corrugated_metro_casing')
    ]))
  })

  event.source('craftmine:wood', source => {
    source.add('craftmine:logs', 'Logs', source.all([
      source.any([
        source.itemTag('minecraft:logs'),
        source.itemTag('quark:ancient_logs'),
        source.itemTag('quark:azalea_logs'),
        source.itemTag('quark:blossom_logs')
      ]),
      source.not(source.any([
        source.itemTag('c:stripped_logs'),
        source.itemTag('c:stripped_woods'),
        source.itemTag('quark:hollow_logs')
      ]))
    ]))
    source.add('craftmine:stripped_logs', 'Stripped Logs', source.itemTag('c:stripped_logs'))
    source.add('craftmine:stripped_wood', 'Stripped Wood', source.itemTag('c:stripped_woods'))
    source.add('craftmine:hollow_logs', 'Hollow Logs', source.itemTag('quark:hollow_logs'))
    source.add('craftmine:planks', 'Planks', source.itemTag('minecraft:planks'))
  })

  event.source('craftmine:building', source => {
    let chippedBirchDoors = source.any([
      source.itemId('chipped:barred_birch_door'),
      source.itemId('chipped:beach_birch_door'),
      source.itemId('chipped:boarded_birch_door'),
      source.itemId('chipped:dual_paneled_birch_door'),
      source.itemId('chipped:fortified_birch_door'),
      source.itemId('chipped:gated_birch_door'),
      source.itemId('chipped:glass_birch_door'),
      source.itemId('chipped:heavy_birch_door'),
      source.itemId('chipped:overgrown_birch_door'),
      source.itemId('chipped:paneled_birch_door'),
      source.itemId('chipped:pressed_birch_door'),
      source.itemId('chipped:screen_birch_door'),
      source.itemId('chipped:secret_birch_door'),
      source.itemId('chipped:shack_birch_door'),
      source.itemId('chipped:sliding_birch_door'),
      source.itemId('chipped:supported_birch_door'),
      source.itemId('chipped:tiled_birch_door'),
      source.itemId('chipped:tile_windowed_birch_door'),
      source.itemId('chipped:windowed_birch_door')
    ])

    source.add('craftmine:doors', 'Doors', source.all([
      source.itemTag('minecraft:doors'),
      source.not(chippedBirchDoors)
    ]))
    source.add('craftmine:chipped_birch_doors', 'Chipped Birch Doors', chippedBirchDoors)
    source.add('craftmine:shutters', 'Shutters', source.any([
      source.itemId('chipped:shuttered_waxed_copper_block'),
      source.itemId('chipped:shuttered_waxed_exposed_copper'),
      source.itemId('chipped:shuttered_waxed_weathered_copper'),
      source.itemId('chipped:shuttered_waxed_oxidized_copper')
    ]))
    source.add('craftmine:trapdoors', 'Trapdoors', source.itemTag('minecraft:trapdoors'))
    source.add('craftmine:fences', 'Fences and Gates', source.any([
      source.itemTag('c:fences'),
      source.itemTag('c:fence_gates')
    ]))
    source.add('craftmine:walls', 'Walls', source.itemTag('minecraft:walls'))
    source.add('craftmine:posts', 'Posts', source.itemTag('quark:posts'))
    source.add('craftmine:stairs', 'Stairs', source.itemTag('minecraft:stairs'))
    source.add('craftmine:slabs', 'Slabs', source.itemTag('minecraft:slabs'))
    source.add('craftmine:vertical_slabs', 'Vertical Slabs', source.itemTag('quark:vertical_slab'))
    source.add('craftmine:stone_buttons', 'Stone Buttons', source.itemTag('minecraft:stone_buttons'))
    source.add('craftmine:wood_buttons', 'Wooden Buttons', source.itemTag('minecraft:wooden_buttons'))
    source.add('craftmine:wood_pressure_plates', 'Wooden Pressure Plates', source.itemTag('minecraft:wooden_pressure_plates'))
    source.add('craftmine:framed_glass', 'Framed Glass', source.all([
      source.itemTag('quark:framed_glasses'),
      source.not(source.itemTag('quark:stained_framed_glasses'))
    ]))
    source.add('craftmine:framed_glass_panes', 'Framed Glass Panes', source.all([
      source.itemTag('quark:framed_glass_panes')
    ]))
    source.add('craftmine:stained_framed_glass', 'Stained Framed Glass', source.itemTag('quark:stained_framed_glasses'))
    source.add('craftmine:stained_framed_glass_panes', 'Stained Framed Glass Panes', source.itemTag('quark:stained_framed_glass_panes'))
    source.add('craftmine:glass_blocks', 'Glass Blocks', source.all([
      source.itemTag('c:glass_blocks'),
      source.not(source.any([
        source.itemTag('quark:framed_glasses')
      ]))
    ]))
    source.add('craftmine:glass_panes', 'Glass Panes', source.all([
      source.itemTag('c:glass_panes'),
      source.not(source.any([
        source.itemTag('quark:framed_glass_panes')
      ]))
    ]))
    source.add('craftmine:bricks', 'Bricks', source.itemTag('c:bricks'))
    source.add('craftmine:cobblestones', 'Cobblestones', source.all([
      source.itemTag('c:cobblestones'),
      source.not(source.itemTag('c:bricks'))
    ]))
    source.add('craftmine:stones', 'Stone Blocks', source.all([
      source.itemTag('c:stones'),
      source.not(source.any([
        source.itemTag('c:cobblestones'),
        source.itemTag('c:bricks'),
        source.itemTag('c:end_stones'),
        source.itemTag('c:netherracks'),
        source.itemTag('c:obsidians')
      ]))
    ]))
    source.add('craftmine:concretes', 'Concrete', source.itemTag('c:concretes'))
    source.add('craftmine:concrete_powders', 'Concrete Powder', source.itemTag('c:concrete_powders'))
    source.add('craftmine:glazed_terracotta', 'Glazed Terracotta', source.itemTag('c:glazed_terracottas'))
    source.add('craftmine:sands', 'Sand', source.itemTag('c:sands'))
    source.add('craftmine:gravels', 'Gravel', source.itemTag('c:gravels'))
    source.add('craftmine:end_stones', 'End Stone', source.itemTag('c:end_stones'))
    source.add('craftmine:netherracks', 'Netherrack', source.itemTag('c:netherracks'))
    source.add('craftmine:obsidians', 'Obsidian', source.itemTag('c:obsidians'))
    source.add('craftmine:bars', 'Bars', source.itemTag('c:bars'))
    source.add('craftmine:chains', 'Chains', source.itemTag('c:chains'))
    source.add('craftmine:ladders', 'Ladders', source.itemTag('c:ladders'))
    source.add('craftmine:ropes', 'Ropes', source.itemTag('c:ropes'))
    source.add('craftmine:dirt', 'Dirt', source.any([
      source.itemTag('minecraft:dirt'),
      source.itemTag('chipped:dirt'),
      source.itemId('minecraft:coarse_dirt'),
      source.itemId('minecraft:rooted_dirt'),
      source.itemId('minecraft:dirt_path'),
      source.itemId('quark:dirt_bricks'),
      source.itemId('quark:dirt_bricks_slab'),
      source.itemId('quark:dirt_bricks_stairs'),
      source.itemId('quark:dirt_bricks_vertical_slab'),
      source.itemId('quark:dirt_bricks_wall')
    ]))
    source.add('craftmine:hedges', 'Hedges', source.any([
      source.itemId('quark:acacia_hedge'),
      source.itemId('quark:ancient_hedge'),
      source.itemId('quark:azalea_hedge'),
      source.itemId('quark:birch_hedge'),
      source.itemId('quark:blue_blossom_hedge'),
      source.itemId('quark:cherry_hedge'),
      source.itemId('quark:dark_oak_hedge'),
      source.itemId('quark:flowering_azalea_hedge'),
      source.itemId('quark:jungle_hedge'),
      source.itemId('quark:lavender_blossom_hedge'),
      source.itemId('quark:mangrove_hedge'),
      source.itemId('quark:oak_hedge'),
      source.itemId('quark:orange_blossom_hedge'),
      source.itemId('quark:red_blossom_hedge'),
      source.itemId('quark:spruce_hedge'),
      source.itemId('quark:yellow_blossom_hedge')
    ]))
    let corundumColors = ['black', 'blue', 'green', 'indigo', 'orange', 'red', 'violet', 'white', 'yellow']
    let corundumIds = []
    for (let color of corundumColors) {
      corundumIds.push('quark:' + color + '_corundum')
      corundumIds.push('quark:waxed_' + color + '_corundum')
      corundumIds.push('quark:' + color + '_corundum_cluster')
      corundumIds.push('quark:' + color + '_corundum_pane')
    }
    source.add('craftmine:corundum', 'Corundum', source.any(corundumIds.map(id => source.itemId(id))))
    source.add('craftmine:mushroom_blocks', 'Mushroom Blocks', source.any([
      source.itemId('minecraft:brown_mushroom_block'),
      source.itemId('minecraft:red_mushroom_block'),
      source.itemTag('chipped:brown_mushroom_block'),
      source.itemTag('chipped:red_mushroom_block')
    ]))
    source.add('craftmine:banners', 'Banners', source.itemTag('minecraft:banners'))
    source.add('craftmine:myalite', 'Myalite', source.any([
      source.itemId('quark:chiseled_myalite_bricks'),
      source.itemId('quark:dusky_myalite'),
      source.itemId('quark:myalite'),
      source.itemId('quark:myalite_bricks'),
      source.itemId('quark:myalite_bricks_slab'),
      source.itemId('quark:myalite_bricks_stairs'),
      source.itemId('quark:myalite_bricks_vertical_slab'),
      source.itemId('quark:myalite_bricks_wall'),
      source.itemId('quark:myalite_crystal'),
      source.itemId('quark:myalite_pillar'),
      source.itemId('quark:myalite_slab'),
      source.itemId('quark:myalite_stairs'),
      source.itemId('quark:myalite_vertical_slab'),
      source.itemId('quark:myalite_wall'),
      source.itemId('quark:polished_myalite'),
      source.itemId('quark:polished_myalite_slab'),
      source.itemId('quark:polished_myalite_stairs'),
      source.itemId('quark:polished_myalite_vertical_slab')
    ]))
  })

  event.source('craftmine:nature', source => {
    source.add('craftmine:leaves', 'Leaves', source.any([
      source.itemTag('minecraft:leaves'),
      source.itemTag('wover:vegetation/leaves'),
      source.itemTag('chipped:acacia_leaves'),
      source.itemTag('chipped:birch_leaves'),
      source.itemTag('chipped:dark_oak_leaves'),
      source.itemTag('chipped:jungle_leaves'),
      source.itemTag('chipped:oak_leaves'),
      source.itemTag('chipped:spruce_leaves'),
      source.itemId('betterend:dragon_tree_leaves'),
      source.itemId('betterend:end_lily_leaf'),
      source.itemId('betterend:glowing_pillar_leaves'),
      source.itemId('betterend:helix_tree_leaves'),
      source.itemId('betterend:lacugrove_leaves'),
      source.itemId('betterend:lucernia_leaves'),
      source.itemId('betterend:lucernia_outer_leaves'),
      source.itemId('betterend:pythadendron_leaves'),
      source.itemId('betterend:tenanea_leaves'),
      source.itemId('betterend:tenanea_outer_leaves'),
      source.itemId('quark:ancient_leaves'),
      source.itemId('quark:blue_blossom_leaves'),
      source.itemId('quark:lavender_blossom_leaves'),
      source.itemId('quark:orange_blossom_leaves'),
      source.itemId('quark:red_blossom_leaves'),
      source.itemId('quark:yellow_blossom_leaves')
    ]))
    source.add('craftmine:saplings', 'Saplings', source.itemTag('minecraft:saplings'))
    source.add('craftmine:flowers', 'Flowers', source.itemTag('minecraft:flowers'))
    let coralIds = ['betterend:bubble_coral']
    let coralColors = ['brain', 'bubble', 'fire', 'horn', 'tube']
    let coralStates = ['', 'dead_']
    let coralForms = ['coral', 'coral_block', 'coral_fan']
    for (let color of coralColors) {
      for (let state of coralStates) {
        for (let form of coralForms) {
          coralIds.push('minecraft:' + state + color + '_' + form)
        }
      }
    }
    source.add('craftmine:corals', 'Corals', source.any(coralIds.map(id => source.itemId(id))))
    source.add('craftmine:leaf_carpets', 'Leaf Carpets', source.any([
      source.itemId('quark:acacia_leaf_carpet'),
      source.itemId('quark:ancient_leaf_carpet'),
      source.itemId('quark:azalea_leaf_carpet'),
      source.itemId('quark:birch_leaf_carpet'),
      source.itemId('quark:blue_blossom_leaf_carpet'),
      source.itemId('quark:cherry_leaf_carpet'),
      source.itemId('quark:dark_oak_leaf_carpet'),
      source.itemId('quark:flowering_azalea_leaf_carpet'),
      source.itemId('quark:jungle_leaf_carpet'),
      source.itemId('quark:lavender_blossom_leaf_carpet'),
      source.itemId('quark:mangrove_leaf_carpet'),
      source.itemId('quark:oak_leaf_carpet'),
      source.itemId('quark:orange_blossom_leaf_carpet'),
      source.itemId('quark:red_blossom_leaf_carpet'),
      source.itemId('quark:spruce_leaf_carpet'),
      source.itemId('quark:yellow_blossom_leaf_carpet')
    ]))
    source.add('craftmine:seeds', 'Seeds', source.itemTag('c:seeds'))
    source.add('craftmine:crops', 'Crops', source.itemTag('c:crops'))
    source.add('craftmine:nether_sprouts', 'Nether Sprouts', source.itemTag('chipped:nether_sprouts'))
    source.add('craftmine:foods', 'Foods', source.all([
      source.itemTag('c:foods'),
      source.not(source.itemTag('c:seeds')),
      source.not(source.itemTag('c:crops')),
      source.not(source.itemTag('c:drinks')),
      source.not(source.itemTag('c:animal_foods')),
      source.not(source.any([
        source.itemTag('c:flours'),
        source.itemTag('c:raw_meat'),
        source.itemTag('c:cooked_meat'),
        source.itemTag('c:raw_fish'),
        source.itemTag('c:cooked_fish'),
        source.itemTag('c:eggs')
      ])),
      source.not(source.any([
        source.itemId('farmersdelight:fruit_salad'),
        source.itemId('farmersdelight:gleaming_salad'),
        source.itemId('farmersdelight:gleaming_salad_block'),
        source.itemId('farmersdelight:mixed_salad'),
        source.itemId('farmersdelight:nether_salad')
      ])),
      source.not(source.itemId('minecraft:suspicious_stew'))
    ]))
    source.add('craftmine:drinks', 'Drinks', source.all([
      source.itemTag('c:drinks'),
      source.not(source.itemTag('c:drinks/juice')),
      source.not(source.itemTag('c:drinks/tea')),
      source.not(source.itemId('betterend:salteago')),
      source.not(source.itemId('create:builders_tea'))
    ]))
    source.add('craftmine:tea', 'Tea', source.any([
      source.itemTag('c:drinks/tea'),
      source.itemId('betterend:salteago'),
      source.itemId('create:builders_tea')
    ]))
    source.add('craftmine:salads', 'Salads', source.any([
      source.itemId('farmersdelight:fruit_salad'),
      source.itemId('farmersdelight:gleaming_salad'),
      source.itemId('farmersdelight:gleaming_salad_block'),
      source.itemId('farmersdelight:mixed_salad'),
      source.itemId('farmersdelight:nether_salad')
    ]))
    source.add('craftmine:juices', 'Juices', source.itemTag('c:drinks/juice'))
    source.add('craftmine:animal_foods', 'Animal Foods', source.itemTag('c:animal_foods'))
    source.add('craftmine:flours', 'Flours', source.itemTag('c:flours'))
    source.add('craftmine:raw_meat', 'Raw Meat', source.itemTag('c:raw_meat'))
    source.add('craftmine:cooked_meat', 'Cooked Meat', source.itemTag('c:cooked_meat'))
    source.add('craftmine:raw_fish', 'Raw Fish', source.itemTag('c:raw_fish'))
    source.add('craftmine:cooked_fish', 'Cooked Fish', source.itemTag('c:cooked_fish'))
    source.add('craftmine:eggs', 'Eggs', source.itemTag('c:eggs'))
    source.add('craftmine:mushrooms', 'Mushrooms', source.itemTag('c:mushrooms'))
    source.add('craftmine:pumpkins', 'Pumpkins', source.itemTag('c:pumpkins'))
    source.add('craftmine:fertilizers', 'Fertilizers', source.itemTag('c:fertilizers'))
    source.add('craftmine:seed_pouch', 'Seed Pouch', source.itemId('quark:seed_pouch'))
    source.add('craftmine:suspicious_stew', 'Suspicious Stew', source.itemId('minecraft:suspicious_stew'))
  })

  event.source('craftmine:storage', source => {
    source.add('craftmine:chests', 'Chests', source.itemTag('c:chests'))
    source.add('craftmine:barrels', 'Barrels', source.itemTag('c:barrels'))
    source.add('craftmine:shulker_boxes', 'Shulker Boxes', source.itemTag('c:shulker_boxes'))
    source.add('craftmine:toolboxes', 'Toolboxes', source.itemTag('create:toolboxes'))
    source.add('craftmine:bookshelves', 'Bookshelves', source.itemTag('c:bookshelves'))
    source.add('craftmine:cabinets', 'Cabinets', source.any([
      source.itemTag('farmersdelight:cabinets'),
      source.itemId('betterend:dragon_tree_cabinet'),
      source.itemId('betterend:end_lotus_cabinet'),
      source.itemId('betterend:helix_tree_cabinet'),
      source.itemId('betterend:jellyshroom_cabinet'),
      source.itemId('betterend:lacugrove_cabinet'),
      source.itemId('betterend:lucernia_cabinet'),
      source.itemId('betterend:mossy_glowshroom_cabinet'),
      source.itemId('betterend:pythadendron_cabinet'),
      source.itemId('betterend:tenanea_cabinet'),
      source.itemId('betterend:umbrella_tree_cabinet')
    ]))
    let tableIds = [
      'minecraft:cartography_table',
      'minecraft:crafting_table',
      'minecraft:enchanting_table',
      'minecraft:fletching_table',
      'minecraft:smithing_table',
      'interiors:wall_mounted_table',
      'create:schematic_table',
      'betterend:dragon_tree_crafting_table',
      'betterend:end_lotus_crafting_table',
      'betterend:helix_tree_crafting_table',
      'betterend:jellyshroom_crafting_table',
      'betterend:lacugrove_crafting_table',
      'betterend:lucernia_crafting_table',
      'betterend:mossy_glowshroom_crafting_table',
      'betterend:pythadendron_crafting_table',
      'betterend:tenanea_crafting_table',
      'betterend:umbrella_tree_crafting_table',
      'chipped:carpenters_table',
      'chipped:loom_table',
      'chipped:mason_table',
      'chipped:tinkering_table'
    ]
    let benchIds = ['chipped:alchemy_bench', 'chipped:botanist_workbench']
    source.add('craftmine:tables', 'Tables', source.any(tableIds.map(id => source.itemId(id))))
    source.add('craftmine:benches', 'Benches', source.any(benchIds.map(id => source.itemId(id))))
    source.add('craftmine:workstations', 'Workstations', source.all([
      source.any([
        source.itemTag('c:player_workstations/crafting_tables'),
        source.itemTag('c:player_workstations/furnaces')
      ]),
      source.not(source.any(tableIds.concat(benchIds).map(id => source.itemId(id))))
    ]))
    source.add('craftmine:backpacks', 'Backpacks', source.all([
      source.any([
        source.itemId('quark:backpack'),
        source.itemId('sophisticatedbackpacks:advanced_alchemy_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_compacting_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_deposit_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_feeding_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_filter_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_jukebox_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_magnet_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_mob_catcher_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_pickup_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_pump_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_refill_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_restock_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_tool_swapper_upgrade'),
        source.itemId('sophisticatedbackpacks:advanced_void_upgrade'),
        source.itemId('sophisticatedbackpacks:alchemy_upgrade'),
        source.itemId('sophisticatedbackpacks:anvil_upgrade'),
        source.itemId('sophisticatedbackpacks:auto_blasting_upgrade'),
        source.itemId('sophisticatedbackpacks:auto_smelting_upgrade'),
        source.itemId('sophisticatedbackpacks:auto_smoking_upgrade'),
        source.itemId('sophisticatedbackpacks:backpack'),
        source.itemId('sophisticatedbackpacks:battery_upgrade'),
        source.itemId('sophisticatedbackpacks:blasting_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/alchemy_bench_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/botanist_workbench_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/carpenters_table_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/glassblower_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/loom_table_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/mason_table_upgrade'),
        source.itemId('sophisticatedbackpacks:chipped/tinkering_table_upgrade'),
        source.itemId('sophisticatedbackpacks:compacting_upgrade'),
        source.itemId('sophisticatedbackpacks:copper_backpack'),
        source.itemId('sophisticatedbackpacks:crafting_upgrade'),
        source.itemId('sophisticatedbackpacks:deposit_upgrade'),
        source.itemId('sophisticatedbackpacks:diamond_backpack'),
        source.itemId('sophisticatedbackpacks:everlasting_upgrade'),
        source.itemId('sophisticatedbackpacks:feeding_upgrade'),
        source.itemId('sophisticatedbackpacks:filter_upgrade'),
        source.itemId('sophisticatedbackpacks:gold_backpack'),
        source.itemId('sophisticatedbackpacks:inception_upgrade'),
        source.itemId('sophisticatedbackpacks:infinity_upgrade'),
        source.itemId('sophisticatedbackpacks:iron_backpack'),
        source.itemId('sophisticatedbackpacks:jukebox_upgrade'),
        source.itemId('sophisticatedbackpacks:magnet_upgrade'),
        source.itemId('sophisticatedbackpacks:mob_catcher_upgrade'),
        source.itemId('sophisticatedbackpacks:netherite_backpack'),
        source.itemId('sophisticatedbackpacks:pickup_upgrade'),
        source.itemId('sophisticatedbackpacks:pump_upgrade'),
        source.itemId('sophisticatedbackpacks:refill_upgrade'),
        source.itemId('sophisticatedbackpacks:restock_upgrade'),
        source.itemId('sophisticatedbackpacks:sleeping_upgrade'),
        source.itemId('sophisticatedbackpacks:smelting_upgrade'),
        source.itemId('sophisticatedbackpacks:smithing_upgrade'),
        source.itemId('sophisticatedbackpacks:smoking_upgrade'),
        source.itemId('sophisticatedbackpacks:stack_downgrade_tier_1'),
        source.itemId('sophisticatedbackpacks:stack_downgrade_tier_2'),
        source.itemId('sophisticatedbackpacks:stack_downgrade_tier_3'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_omega_tier'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_starter_tier'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_1_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_2_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_3_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_starter_tier_to_tier_4_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_1'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_2_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_3_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_1_to_tier_4_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_2'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_3_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_2_to_tier_4_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_3'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_3_to_tier_4_conversion'),
        source.itemId('sophisticatedbackpacks:stack_upgrade_tier_4'),
        source.itemId('sophisticatedbackpacks:stonecutter_upgrade'),
        source.itemId('sophisticatedbackpacks:survival_infinity_upgrade'),
        source.itemId('sophisticatedbackpacks:tank_upgrade'),
        source.itemId('sophisticatedbackpacks:tool_swapper_upgrade'),
        source.itemId('sophisticatedbackpacks:upgrade_base'),
        source.itemId('sophisticatedbackpacks:void_upgrade'),
        source.itemId('sophisticatedbackpacks:xp_pump_upgrade')
      ]),
      source.not(source.itemTag('sophisticatedbackpacks:upgrade'))
    ]))
    source.add('craftmine:backpack_upgrades', 'Backpack Upgrades', source.all([
      source.itemTag('sophisticatedbackpacks:upgrade'),
      source.not(source.itemId('sophisticatedbackpacks:sleeping_upgrade'))
    ]))
  })

  event.source('craftmine:camping', source => {
    source.add('craftmine:sleeping_gear', 'Sleeping Gear', source.any([
      source.itemId('sophisticatedbackpacks:sleeping_bag_preview'),
      source.itemId('sophisticatedbackpacks:sleeping_upgrade')
    ]))
  })

  event.source('craftmine:vinery', source => {
    source.add('craftmine:vinery_grapes', 'Vinery Grapes', source.any([
      source.itemId('vinery:red_grape'),
      source.itemId('vinery:white_grape'),
      source.itemId('vinery:red_savanna_grapes'),
      source.itemId('vinery:white_savanna_grapes'),
      source.itemId('vinery:red_taiga_grapes'),
      source.itemId('vinery:white_taiga_grapes'),
      source.itemId('vinery:red_jungle_grapes'),
      source.itemId('vinery:white_jungle_grapes')
    ]))
    source.add('craftmine:vinery_grape_juice', 'Vinery Grape Juice', source.any([
      source.itemId('vinery:red_grapejuice'),
      source.itemId('vinery:white_grapejuice'),
      source.itemId('vinery:red_savanna_grapejuice'),
      source.itemId('vinery:white_savanna_grapejuice'),
      source.itemId('vinery:red_taiga_grapejuice'),
      source.itemId('vinery:white_taiga_grapejuice'),
      source.itemId('vinery:red_jungle_grapejuice'),
      source.itemId('vinery:white_jungle_grapejuice')
    ]))
    source.add('craftmine:vinery_wines', 'Vinery Wines', source.any([
      source.itemId('vinery:apple_cider'),
      source.itemId('vinery:apple_wine'),
      source.itemId('vinery:mead'),
      source.itemId('vinery:glowing_wine'),
      source.itemId('vinery:solaris_wine'),
      source.itemId('vinery:kelp_cider'),
      source.itemId('vinery:eiswein'),
      source.itemId('vinery:aegis_wine'),
      source.itemId('vinery:villagers_fright'),
      source.itemId('vinery:clark_wine'),
      source.itemId('vinery:jellie_wine'),
      source.itemId('vinery:noir_wine'),
      source.itemId('vinery:red_wine'),
      source.itemId('vinery:strad_wine'),
      source.itemId('vinery:cherry_wine'),
      source.itemId('vinery:cristel_wine'),
      source.itemId('vinery:lilitu_wine'),
      source.itemId('vinery:jo_special_mixture'),
      source.itemId('vinery:bolvar_wine'),
      source.itemId('vinery:magnetic_wine'),
      source.itemId('vinery:stal_wine'),
      source.itemId('vinery:chenet_wine'),
      source.itemId('vinery:bottle_mojang_noir'),
      source.itemId('vinery:chorus_wine'),
      source.itemId('vinery:creepers_crush'),
      source.itemId('vinery:mellohi_wine')
    ]))
    source.add('craftmine:vinery_grape_bags', 'Vinery Grape Bags', source.any([
      source.itemId('vinery:red_grape_bag'),
      source.itemId('vinery:white_grape_bag'),
      source.itemId('vinery:red_savanna_grape_bag'),
      source.itemId('vinery:white_savanna_grape_bag'),
      source.itemId('vinery:red_taiga_grape_bag'),
      source.itemId('vinery:white_taiga_grape_bag'),
      source.itemId('vinery:red_jungle_grape_bag'),
      source.itemId('vinery:white_jungle_grape_bag')
    ]))

    let wineRackWoods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped', 'dark_cherry']
    let wineRackSizes = ['small', 'mid', 'big']
    let wineRackIds = []
    for (let wood of wineRackWoods) {
      for (let size of wineRackSizes) {
        wineRackIds.push('vinery:' + wood + '_wine_rack_' + size)
      }
    }
    source.add('craftmine:vinery_wine_racks', 'Vinery Wine Racks', source.any(wineRackIds.map(id => source.itemId(id))))

    source.add('craftmine:vinery_storage', 'Vinery Storage', source.any([
      source.itemId('vinery:wine_box'),
      source.itemId('vinery:storage_pot')
    ]))
    source.add('craftmine:vinery_processing', 'Vinery Processing', source.any([
      source.itemId('vinery:grapevine_pot'),
      source.itemId('vinery:fermentation_barrel'),
      source.itemId('vinery:apple_press')
    ]))
  })

  event.source('craftmine:beachparty', source => {
    source.add('craftmine:rubber_rings', 'Beachparty Rubber Rings', source.any([
      source.itemId('beachparty:rubber_ring_blue'),
      source.itemId('beachparty:rubber_ring_pink'),
      source.itemId('beachparty:rubber_ring_stripped'),
      source.itemId('beachparty:rubber_ring_pelican'),
      source.itemId('beachparty:rubber_ring_axolotl')
    ]))
  })

  event.source('craftmine:cards', source => {
    source.add('craftmine:bank_cards', 'Bank Cards', source.any([
      source.itemTag('numismatics:cards'),
      source.itemTag('numismatics:authorized_cards')
    ]))
    source.add('craftmine:id_cards', 'ID Cards', source.itemTag('numismatics:id_cards'))
  })

  event.source('craftmine:decor', source => {
    source.add('craftmine:fireworks', 'Fireworks', source.any([
      source.itemId('minecraft:firework_rocket'),
      source.itemId('minecraft:firework_star')
    ]))
    source.add('craftmine:beds', 'Beds', source.itemTag('minecraft:beds'))
    source.add('craftmine:candles', 'Candles', source.itemTag('minecraft:candles'))
    source.add('craftmine:signs', 'Signs', source.itemTag('minecraft:signs'))
    source.add('craftmine:hanging_signs', 'Hanging Signs', source.itemTag('minecraft:hanging_signs'))
    source.add('craftmine:wool', 'Wool', source.itemTag('minecraft:wool'))
    source.add('craftmine:wool_carpets', 'Wool Carpets', source.itemTag('minecraft:wool_carpets'))
    source.add('craftmine:music_discs', 'Music Discs', source.itemTag('c:music_discs'))
    source.add('craftmine:banner_patterns', 'Banner Patterns', source.any([
      source.itemId('alexsmobs:banner_pattern_australia_0'),
      source.itemId('alexsmobs:banner_pattern_australia_1'),
      source.itemId('alexsmobs:banner_pattern_bear'),
      source.itemId('alexsmobs:banner_pattern_brazil'),
      source.itemId('alexsmobs:banner_pattern_new_mexico'),
      source.itemId('minecraft:creeper_banner_pattern'),
      source.itemId('minecraft:flow_banner_pattern'),
      source.itemId('minecraft:flower_banner_pattern'),
      source.itemId('minecraft:globe_banner_pattern'),
      source.itemId('minecraft:guster_banner_pattern'),
      source.itemId('minecraft:mojang_banner_pattern'),
      source.itemId('minecraft:piglin_banner_pattern'),
      source.itemId('minecraft:skull_banner_pattern')
    ]))
    source.add('craftmine:stools', 'Stools', source.itemTag('quark:stools'))
    source.add('craftmine:loom_patterns', 'Loom Patterns', source.itemTag('c:loom_patterns'))
    let lampIds = [
      'create:rose_quartz_lamp',
      'minecraft:redstone_lamp',
      'quark:stone_brick_lamp',
      'quark:stone_lamp'
    ]
    let createdecoLampColors = ['blue', 'green', 'red', 'yellow']
    let createdecoLampMaterials = ['andesite', 'brass', 'copper', 'industrial_iron', 'iron', 'zinc']
    for (let color of createdecoLampColors) {
      for (let material of createdecoLampMaterials) {
        lampIds.push('createdeco:' + color + '_' + material + '_lamp')
      }
    }
    let chippedLampStyles = ['edged', 'fancy', 'hived', 'inlayed', 'nice', 'ornate', 'reinforced', 'smooth']
    for (let style of chippedLampStyles) {
      lampIds.push('chipped:' + style + '_redstone_lamp')
      lampIds.push('chipped:' + style + '_white_redstone_lamp')
    }
    lampIds.push('chipped:thick_inlayed_redstone_lamp')
    lampIds.push('chipped:thick_white_inlayed_redstone_lamp')
    for (let color of ['black', 'blue', 'green', 'indigo', 'orange', 'red', 'violet', 'white', 'yellow']) {
      lampIds.push('quark:' + color + '_crystal_lamp')
    }
    source.add('craftmine:lamps', 'Lamps', source.any(lampIds.map(id => source.itemId(id))))
    source.add('craftmine:clocks', 'Clocks', source.any([
      source.itemId('minecraft:clock'),
      source.itemId('create:cuckoo_clock'),
      source.itemId('create:mysterious_cuckoo_clock'),
      source.itemId('createrailwaysnavigator:train_station_clock')
    ]))
  })

  event.source('craftmine:materials', source => {
    source.add('craftmine:gems', 'Gems', source.itemTag('c:gems'))
    source.add('craftmine:ingots', 'Ingots', source.itemTag('c:ingots'))
    source.add('craftmine:nuggets', 'Nuggets', source.itemTag('c:nuggets'))
    source.add('craftmine:dyes', 'Dyes', source.itemTag('c:dyes'))
    source.add('craftmine:ores', 'Ores', source.itemTag('c:ores'))
    source.add('craftmine:raw_materials', 'Raw Materials', source.itemTag('c:raw_materials'))
    source.add('craftmine:storage_blocks', 'Storage Blocks', source.itemTag('c:storage_blocks'))
    source.add('craftmine:plates', 'Plates', source.itemTag('c:plates'))
    source.add('craftmine:rods', 'Rods', source.itemTag('c:rods'))
    source.add('craftmine:buckets', 'Buckets', source.itemTag('c:buckets'))
    source.add('craftmine:potions', 'Potions', source.itemTag('c:potions'))
    source.add('craftmine:leathers', 'Leather', source.itemTag('c:leathers'))
    source.add('craftmine:bones', 'Bones', source.itemTag('c:bones'))
    source.add('craftmine:feathers', 'Feathers', source.itemTag('c:feathers'))
    source.add('craftmine:strings', 'String', source.itemTag('c:strings'))
    source.add('craftmine:gunpowders', 'Gunpowder', source.itemTag('c:gunpowders'))
    source.add('craftmine:ender_pearls', 'Ender Pearls', source.itemTag('c:ender_pearls'))
    source.add('craftmine:slimeballs', 'Slimeballs', source.any([
      source.itemTag('c:slime_balls'),
      source.itemTag('c:slimeballs')
    ]))
  })

  event.source('craftmine:equipment', source => {
    source.add('craftmine:tools', 'Tools', source.itemTag('c:tools'))
    source.add('craftmine:armor', 'Armor', source.itemTag('c:armors'))
    source.add('craftmine:horse_armor', 'Horse Armor', source.any([
      source.itemId('minecraft:leather_horse_armor'),
      source.itemId('minecraft:iron_horse_armor'),
      source.itemId('minecraft:golden_horse_armor'),
      source.itemId('minecraft:diamond_horse_armor')
    ]))
  })

  event.source('craftmine:transport', source => {
    source.add('craftmine:boats', 'Boats', source.all([
      source.itemTag('minecraft:boats'),
      source.not(source.itemTag('minecraft:chest_boats'))
    ]))
    source.add('craftmine:chest_boats', 'Chest Boats', source.itemTag('minecraft:chest_boats'))
    source.add('craftmine:rails', 'Rails', source.itemTag('minecraft:rails'))
  })
})
