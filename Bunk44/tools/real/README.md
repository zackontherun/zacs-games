# The realistic hut and people

Made with Blender's Python package (`pip install bpy pillow scipy numpy`). Nothing here ships to the player.

1. `python hut_real.py look OUT talk,match,phone,field,plank` gives quick pictures.
2. `ONLY=D SIZE=2048 SPP=12 python hut_real.py bake HUT` and `ONLY=E ... bake GROUND` bake colour, relief and six lights. About 20 minutes on four cores.
3. `python pack_real.py HUT ../../assets GROUND` writes the game's files. It keeps the people in `hut.bin.gz`.
4. `body.py`, `tex_body.py` and `tex_head.py` (each `ASSETS_IN ASSETS_OUT`) refine the people. **Run them once, on the assets of Release 13**, because they work on the older, coarser files.

5. `sergeant.py ASSETS` makes Sergeant's jockey cap, stripes and name tag. His head is the third one in `folk.bin.gz` (`sgt_*`), and `tex_head.py IN OUT sgt` painted his face.

Keep every measurement in `hut_real.py`: the camera spots, the planks and the phone in `src/` rely on them. Sources of the photos are in `CREDITS.md`.
