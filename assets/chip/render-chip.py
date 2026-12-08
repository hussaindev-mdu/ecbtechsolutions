# Renders a top-down 3D IC chip as a 9-slice image for CSS border-image.
# Layout in units (1 unit = 1 CSS px; rendered at 2x):
#   width 132 = left cap 22 + middle 88 (8 pin pitches of 11) + right cap 22
#   height 62 = top pins 7 + body 48 + bottom pins 7
import bpy, sys, math

argv = sys.argv[sys.argv.index("--") + 1:]
body_hex, lit, out = argv[0], argv[1] == "1", argv[2]
pin_hex = argv[3] if len(argv) > 3 else "#c9d2dc"
rough_body = float(argv[4]) if len(argv) > 4 else 0.42

def hex_rgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c] + [1]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = 160
sc.cycles.use_denoising = True
sc.cycles.device = "CPU"
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = 264, 124
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "Standard"
sc.render.filepath = out

world = bpy.data.worlds.new("w"); sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.6, 0.68, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 1.1

def mat(name, color, metal=0.0, rough=0.5, emit=None, strength=0.0, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = color
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    if "Coat Weight" in b.inputs: b.inputs["Coat Weight"].default_value = coat
    if emit:
        b.inputs["Emission Color"].default_value = emit
        b.inputs["Emission Strength"].default_value = strength
    return m

def box(name, x0, y0, z0, x1, y1, z1, material, bevel):
    bpy.ops.mesh.primitive_cube_add(location=((x0+x1)/2, (y0+y1)/2, (z0+z1)/2))
    o = bpy.context.object; o.name = name
    o.scale = ((x1-x0)/2, (y1-y0)/2, (z1-z0)/2)
    bpy.ops.object.transform_apply(scale=True)
    m = o.modifiers.new("bev", "BEVEL"); m.width = bevel; m.segments = 5; m.limit_method = "NONE"
    bpy.ops.object.shade_smooth()
    o.data.materials.append(material)
    return o

body_m = mat("body", hex_rgb(body_hex), rough=rough_body, coat=0.35)
light_set = pin_hex != "#c9d2dc"
if lit and light_set:
    # Deeper teal so the "powered" pins read on a light page background
    pin_m = mat("pin", hex_rgb("#00a396"), metal=0.3, rough=0.3, emit=hex_rgb("#00a396"), strength=0.25)
elif lit:
    pin_m = mat("pin", hex_rgb("#7ff5e8"), metal=0.6, rough=0.25, emit=hex_rgb("#02d6c6"), strength=6.0)
else:
    pin_m = mat("pin", hex_rgb(pin_hex), metal=1.0, rough=0.22)
dot_m = mat("dot", [c * 0.55 for c in hex_rgb(body_hex)[:3]] + [1], rough=0.85)

W, H, P = 132.0, 62.0, 7.0
box("body", 0.4, P, 0, W - 0.4, H - P, 5.0, body_m, 3.2)
for k in range(10):
    cx = 16.5 + 11 * k
    for (y0, y1) in ((0.3, P + 3), (H - P - 3, H - 0.3)):
        box(f"pin{k}{y0}", cx - 2, y0, 0, cx + 2, y1, 1.3, pin_m, 0.55)

# Pin-1 dimple (shallow, matte) in the top-left corner
bpy.ops.mesh.primitive_cylinder_add(radius=2.1, depth=0.4, location=(9.5, H - P - 5.5, 5.0))
d = bpy.context.object; d.data.materials.append(dot_m); bpy.ops.object.shade_smooth()

# Lights: soft key from top-left, cool rim from the right, and a fill
def area(loc, rot, power, size, color=(1, 1, 1)):
    l = bpy.data.lights.new("a", "AREA"); l.energy = power; l.size = size; l.color = color
    o = bpy.data.objects.new("a", l); o.location = loc; o.rotation_euler = rot
    sc.collection.objects.link(o)
# Lights are uniform along X (long strips), so the body shading does not change from left to right
# and the middle of the 9-slice can repeat without visible bands.
def strip(loc, rot, power, sx, sy, color=(1, 1, 1)):
    l = bpy.data.lights.new("s", "AREA"); l.shape = "RECTANGLE"; l.size = sx; l.size_y = sy
    l.energy = power; l.color = color
    o = bpy.data.objects.new("s", l); o.location = loc; o.rotation_euler = rot
    sc.collection.objects.link(o)
strip((66, 140, 80), (math.radians(-50), 0, 0), 600000, 2000, 40)            # key from the top edge
strip((66, -60, 50), (math.radians(55), 0, 0), 70000, 2000, 30, (0.75, 0.9, 1))  # cool bounce from below
strip((66, 31, 160), (0, 0, 0), 160000, 2000, 200)                             # overhead fill

cam_d = bpy.data.cameras.new("c"); cam_d.type = "ORTHO"; cam_d.ortho_scale = W
cam = bpy.data.objects.new("c", cam_d); cam.location = (W / 2, H / 2, 100)
sc.collection.objects.link(cam); sc.camera = cam
bpy.ops.render.render(write_still=True)
