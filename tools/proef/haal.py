import json,urllib.request,os,concurrent.futures as cf
def op(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=90).read()
M="sofa_03 modern_wooden_cabinet coffee_table_round_01 potted_plant_04 potted_plant_01 potted_plant_02 fancy_picture_frame_01 fancy_picture_frame_02 hanging_picture_frame_01 modern_ceiling_lamp_01 dining_chair_02 round_wooden_table_01 electric_stove vintage_microwave painted_wooden_cabinet wall_clock vintage_day_bed ClassicNightstand_01 wooden_bookshelf_worn cardboard_box_01 vintage_suitcase metal_office_desk classic_laptop desk_lamp_arm_01 outdoor_table_chair_set_01 planter_box_01 planter_box_02 watering_can_metal_01 metal_trash_can tree_small_02 shrub_01 shrub_02 shrub_03 shrub_04 grass_medium_01 grass_medium_02 dandelion_01 flower_gazania flower_empodium fern_02 street_lamp_01 root_cluster_01 root_cluster_02 namaqualand_stones_01 rock_moss_set_01 old_tyre propane_tank football wooden_ladder modern_arm_chair_01 ornate_mirror_01 rusted_wheel_rim_01 island_tree_02 celandine_01 periwinkle_plant decorative_book_set_01".split()
T="red_brick_03 clay_roof_tiles_02 wood_floor brown_mud_leaves_01 brown_mud_03 brown_mud_rocks_01 aerial_grass_rock concrete_wall_008 painted_plaster_wall wood_planks_grey weathered_planks cobblestone_floor_08 brick_wall_001 red_brick_plaster_patch_02 beige_wall_001 leafy_grass sparse_grass roof_tiles_14 grey_roof_tiles forrest_ground_01 herringbone_parquet".split()
def m(i):
    try:
        f=json.loads(op(f'https://api.polyhaven.com/files/{i}'))['gltf']; r='1k'; g=f[r]['gltf']; d=f'm/{i}'; os.makedirs(d,exist_ok=True); open(f'{d}/{i}.gltf','wb').write(op(g['url']))
        for p,x in g['include'].items(): os.makedirs(os.path.dirname(f'{d}/{p}'),exist_ok=True); open(f'{d}/{p}','wb').write(op(x['url']))
        return i,'ok'
    except Exception as e: return i,repr(e)[:80]
def t(i):
    try:
        f=json.loads(op(f'https://api.polyhaven.com/files/{i}')); os.makedirs(f't/{i}',exist_ok=True)
        for k,n in (('Diffuse','kleur'),('nor_gl','norm'),('Rough','ruw'),('Displacement','hoog')):
            if k in f: open(f't/{i}/{n}.jpg','wb').write(op(f[k]['1k' if k!='Diffuse' else '2k']['jpg']['url']))
        return i,'ok'
    except Exception as e: return i,repr(e)[:80]
with cf.ThreadPoolExecutor(8) as x: r=list(x.map(m,M))+list(x.map(t,T))
print('mis:',[a for a in r if a[1]!='ok'])
for h in ('kloofendal_48d_partly_cloudy_puresky','qwantani_late_afternoon_puresky','belfast_sunset_puresky'):
    try: u=json.loads(op(f'https://api.polyhaven.com/files/{h}'))['hdri']['2k']['hdr']['url']; open(h+'.hdr','wb').write(op(u)); print(h)
    except Exception as e: print(h,e)
