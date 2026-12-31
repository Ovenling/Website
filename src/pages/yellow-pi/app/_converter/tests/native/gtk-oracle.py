"""Opt-in, display-free GTK CSS parser/color oracle; each major runs separately."""
import ctypes as c
import json
import os
import sys

major = int(sys.argv[1])
lib = c.CDLL(os.environ[f'YELLOW_PI_GTK{major}_LIBRARY'])
with open(sys.argv[2]) as source:
    request = json.load(source)

def function(name, result, *arguments):
    fn = getattr(lib, name)
    fn.restype = result
    fn.argtypes = list(arguments)
    return fn

class GError(c.Structure):
    _fields_ = [('domain', c.c_uint), ('code', c.c_int), ('message', c.c_char_p)]

class RGBA(c.Structure):
    _fields_ = [(key, c.c_double if major == 3 else c.c_float) for key in 'rgba']

errors = []
callback_type = c.CFUNCTYPE(None, c.c_void_p, c.c_void_p, c.POINTER(GError), c.c_void_p)
quark = function('g_quark_to_string', c.c_char_p, c.c_uint)

@callback_type
def parsing_error(provider, section, error, data):
    domain = (quark(error.contents.domain) or b'').decode()
    if 'warning' not in domain:
        errors.append(error.contents.message.decode())

provider = function('gtk_css_provider_new', c.c_void_p)()
connect = function('g_signal_connect_data', c.c_ulong, c.c_void_p, c.c_char_p, callback_type, c.c_void_p, c.c_void_p, c.c_int)
connect(provider, b'parsing-error', parsing_error, None, None, 0)
css = request.get('css', '').encode()
if major == 3:
    load = function('gtk_css_provider_load_from_data', c.c_int, c.c_void_p, c.c_char_p, c.c_ssize_t, c.POINTER(c.POINTER(GError)))
    error = c.POINTER(GError)()
    ok = load(provider, css, len(css), c.byref(error))
    if not ok and error:
        errors.append(error.contents.message.decode())
else:
    function('gtk_css_provider_load_from_string', None, c.c_void_p, c.c_char_p)(provider, css)

colors = []
if major == 3:
    props = function('gtk_style_properties_new', c.c_void_p)()
    parse_rgba = function('gdk_rgba_parse', c.c_int, c.POINTER(RGBA), c.c_char_p)
    literal = function('gtk_symbolic_color_new_literal', c.c_void_p, c.POINTER(RGBA))
    named = function('gtk_symbolic_color_new_name', c.c_void_p, c.c_char_p)
    shade = function('gtk_symbolic_color_new_shade', c.c_void_p, c.c_void_p, c.c_double)
    alpha = function('gtk_symbolic_color_new_alpha', c.c_void_p, c.c_void_p, c.c_double)
    mix = function('gtk_symbolic_color_new_mix', c.c_void_p, c.c_void_p, c.c_void_p, c.c_double)
    def parse(value):
        if isinstance(value, list):
            if value[0] == 'shade': return shade(parse(value[1]), value[2])
            if value[0] == 'alpha': return alpha(parse(value[1]), value[2])
            if value[0] == 'mix': return mix(parse(value[1]), parse(value[2]), value[3])
            raise ValueError('Unknown constructor')
        if value.startswith('@'): return named(value[1:].encode())
        rgba = RGBA()
        if not parse_rgba(c.byref(rgba), value.encode()):
            raise ValueError(f'Invalid native literal {value}')
        return literal(c.byref(rgba))
    resolve = function('gtk_symbolic_color_resolve', c.c_int, c.c_void_p, c.c_void_p, c.POINTER(RGBA))
    map_color = function('gtk_style_properties_map_color', None, c.c_void_p, c.c_char_p, c.c_void_p)
    for name, value in request.get('definitions', {}).items():
        symbolic = parse(value)
        if not symbolic:
            raise ValueError(f'Invalid native color {value}')
        map_color(props, name.encode(), symbolic)
    for text in request.get('colors', []):
        symbolic = parse(text)
        rgba = RGBA()
        if not symbolic or not resolve(symbolic, props, c.byref(rgba)):
            raise ValueError(f'Unresolved native color {text}')
        colors.append([getattr(rgba, key) for key in 'rgba'])
print(json.dumps({'errors': errors, 'colors': colors}))
sys.exit(1 if errors else 0)
