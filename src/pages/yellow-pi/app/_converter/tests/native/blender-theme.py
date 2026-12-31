"""Load controlled test fixtures using Blender's actual theme preset operator."""
import bpy
import contextlib
import io
import json
import sys
from pathlib import Path

manifest_path = Path(sys.argv[sys.argv.index("--") + 1])
manifest = json.loads(manifest_path.read_text())
results = []
for case in manifest["cases"]:
    messages = io.StringIO()
    with contextlib.redirect_stdout(messages):
        status = bpy.ops.script.execute_preset(
            filepath=case["file"], menu_idname="USERPREF_MT_interface_theme_presets")
    assert status == {"FINISHED"}, status
    root = bpy.context.preferences.themes[0]
    colors, settings = {}, {}

    def walk(value, path=""):
        for prop in value.bl_rna.properties:
            if prop.identifier == "rna_type" or prop.is_skip_save:
                continue
            key = f"{path}.{prop.identifier}" if path else prop.identifier
            item = getattr(value, prop.identifier)
            if prop.type == "FLOAT" and prop.subtype == "COLOR_GAMMA" and prop.array_length in (3, 4):
                colors[key] = "#" + "".join(f"{round(c * 255):02X}" for c in item)
            elif prop.type == "POINTER" and item is not None:
                walk(item, key)
            elif prop.type == "COLLECTION":
                for i, child in enumerate(item):
                    walk(child, f"{key}.{i}")
            elif prop.type in ("BOOLEAN", "ENUM", "INT", "FLOAT"):
                settings[key] = list(item) if getattr(prop, "is_array", False) else item

    walk(root)
    results.append({"file": case["file"], "colors": colors, "settings": settings, "messages": messages.getvalue()})

Path(manifest["output"]).write_text(json.dumps({"version": bpy.app.version_string, "results": results}))
