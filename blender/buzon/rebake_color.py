# Vuelve a hornear el color del buzon cuando cambie la pintura o un material.
# Ojo: borra lo que hayas pintado encima de buzon_color.
#
# En Blender con buzon.blend: Scripting > Abrir este archivo > Ejecutar (Alt+P).
# Despues Cmd+S y exportar el glb.
import os

import bpy
import numpy as np

if bpy.context.object and bpy.context.object.mode != "OBJECT":
    bpy.ops.object.mode_set(mode="OBJECT")

folder = os.path.dirname(bpy.data.filepath)
scene = bpy.context.scene

# Se hornea desde Buzon_nodos (oculto): misma forma y UV, con los seis materiales.
source = bpy.data.objects["Buzon_nodos"]
collection = bpy.data.collections["Buzon_materiales"]
layer = bpy.context.view_layer.layer_collection.children[collection.name]
was_hidden = (collection.hide_viewport, collection.hide_render, layer.hide_viewport, layer.exclude)
collection.hide_viewport = collection.hide_render = False
layer.hide_viewport = layer.exclude = False
source.hide_set(False)

previous_engine = scene.render.engine
scene.render.engine = "CYCLES"  # solo Cycles puede hornear
scene.cycles.samples = 4
bpy.ops.object.select_all(action="DESELECT")
source.select_set(True)
bpy.context.view_layer.objects.active = source

color = bpy.data.images["buzon_color"]

# En cada material: se pone la imagen destino y el color sale como luz propia,
# pa copiarlo sin sombras.
temporary = []
for material in source.data.materials:
    tree = material.node_tree
    principled = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
    output = next(n for n in tree.nodes if n.type == "OUTPUT_MATERIAL")
    target = tree.nodes.new("ShaderNodeTexImage")
    target.image = color
    for node in tree.nodes:
        node.select = False
    target.select = True
    tree.nodes.active = target
    emission = tree.nodes.new("ShaderNodeEmission")
    base = principled.inputs["Base Color"]
    if base.is_linked:
        tree.links.new(base.links[0].from_socket, emission.inputs["Color"])
    else:
        emission.inputs["Color"].default_value = tuple(base.default_value)
    tree.links.new(emission.outputs["Emission"], output.inputs["Surface"])
    temporary.append((tree, principled, output, target, emission))

try:
    bpy.ops.object.bake(type="EMIT", margin=8, use_clear=True)
finally:
    # Deja los materiales y la escena como estaban.
    for tree, principled, output, target, emission in temporary:
        tree.nodes.remove(target)
        tree.nodes.remove(emission)
        tree.links.new(principled.outputs["BSDF"], output.inputs["Surface"])
    scene.render.engine = previous_engine
    collection.hide_viewport, collection.hide_render, layer.hide_viewport, layer.exclude = was_hidden

# Sombra de rincones (AO, horneada la primera vez) multiplicada sobre el color.
width, height = color.size
pixels = np.empty(width * height * 4, np.float32)
color.pixels.foreach_get(pixels)
ao_image = bpy.data.images.load(os.path.join(folder, "textures", "buzon_ao.png"), check_existing=False)
ao_image.colorspace_settings.name = "Non-Color"
ao = np.empty_like(pixels)
ao_image.pixels.foreach_get(ao)
bpy.data.images.remove(ao_image)
pixels = pixels.reshape(-1, 4)
pixels[:, :3] *= 0.4 + 0.6 * ao.reshape(-1, 4)[:, :1]
color.pixels.foreach_set(pixels.ravel())

color.filepath_raw = os.path.join(folder, "textures", "buzon_color.png")
color.file_format = "PNG"
color.save()
# Hay que meterle el archivo nuevo al .blend, si no el glb sale con el viejo.
with open(color.filepath_raw, "rb") as file:
    data = file.read()
color.pack(data=data, data_len=len(data))

# Vuelve a dejar seleccionado el modelo que se exporta.
bpy.ops.object.select_all(action="DESELECT")
final = bpy.data.objects["Buzon"]
final.select_set(True)
bpy.context.view_layer.objects.active = final
print("Color horneado en", color.filepath_raw)
