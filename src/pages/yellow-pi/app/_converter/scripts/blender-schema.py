"""Extract theme data using an already installed Blender, never an uploaded script.

Run with --background --factory-startup --disable-autoexec --python this-file
and a temporary BLENDER_USER_CONFIG. Output is relative to the working directory.
"""
import bpy
import json
from pathlib import Path

nodes, fields, settings = {}, {}, {}


def walk(value, path=""):
    nodes[path] = {"type": value.bl_rna.identifier, "collections": {}}
    for prop in value.bl_rna.properties:
        key = prop.identifier
        if key == "rna_type" or prop.is_skip_save:
            continue
        target = f"{path}.{key}" if path else key
        item = getattr(value, key)
        if prop.type == "FLOAT" and prop.subtype == "COLOR_GAMMA" and prop.array_length in (3, 4):
            fields[target] = {
                "channels": prop.array_length,
                "label": prop.name,
                "default": "#" + "".join(f"{round(c * 255):02X}" for c in item),
            }
        elif prop.type == "POINTER" and item is not None:
            walk(item, target)
        elif prop.type == "COLLECTION":
            nodes[path]["collections"][key] = len(item)
            for i, child in enumerate(item):
                walk(child, f"{target}.{i}")
        elif prop.type in ("BOOLEAN", "ENUM", "INT", "FLOAT"):
            settings[target] = {
                "type": prop.type,
                "value": list(item) if getattr(prop, "is_array", False) else item,
            }
            if prop.type == "ENUM":
                settings[target]["items"] = [i.identifier for i in prop.enum_items]
            if prop.type in ("INT", "FLOAT"):
                settings[target].update(min=prop.hard_min, max=prop.hard_max)


walk(bpy.context.preferences.themes[0])
Path("src/core/blender-schema.json").write_text(json.dumps({
    "version": bpy.app.version_string,
    "hash": bpy.app.build_hash.decode(),
    "nodes": nodes,
    "fields": fields,
    "settings": settings,
}, indent=2) + "\n")
