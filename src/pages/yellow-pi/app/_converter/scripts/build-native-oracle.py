"""Build a development-only oracle from a pinned local Vicinae checkout and Qt.
No downloads, desktop activation, or modifications to the reference checkout.
"""
import argparse
import pathlib
import subprocess
import tempfile

parser = argparse.ArgumentParser()
parser.add_argument('--vicinae-source', type=pathlib.Path, required=True)
parser.add_argument('--qt-prefix', type=pathlib.Path, required=True)
args = parser.parse_args()
revision = 'd3abfbc2afe149d48c9bc3ba95f6689e965891c7'
work = pathlib.Path(tempfile.mkdtemp(prefix='yellow-pi-native-'))

def source(path):
    return subprocess.check_output(['git', '-C', str(args.vicinae_source), 'show', f'{revision}:{path}'])

for path in ['theme/theme-file.hpp', 'theme/theme-file.cpp', 'theme/theme-parser.cpp', 'theme/colors.hpp', 'common/types.hpp']:
    dest = work / path
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(source('src/server/src/' + path))
(work / 'tomlplusplus').mkdir()
(work / 'tomlplusplus/toml.hpp').write_bytes(source('vendor/tomlplusplus/toml.hpp'))
# These unrelated UI includes are unused by the color resolver except for one
# string formatter. Stubs avoid linking the complete application; parser,
# native defaults, transformations and resolve() implementations are unmodified.
(work / 'theme.hpp').write_text('#pragma once\n')
(work / 'utils.hpp').write_text('#pragma once\n#include <qcolor.h>\nnamespace Utils { inline QString rgbaFromColor(const QColor &c) { return c.name(QColor::HexArgb); } }\n')
qt = args.qt_prefix
pathlib.Path('artifacts/native').mkdir(parents=True, exist_ok=True)
output = pathlib.Path('artifacts/native/vicinae-oracle').resolve()
command = ['g++', '-std=c++23', '-fPIC', '-O2', '-include', 'memory', '-include', 'expected', '-include', 'optional', '-include', 'vector',
           f'-I{work}', f'-I{qt}/include', f'-I{qt}/include/QtCore', f'-I{qt}/include/QtGui',
           'tests/native/oracle.cpp', str(work / 'theme/theme-file.cpp'), str(work / 'theme/theme-parser.cpp'),
           f'-L{qt}/lib', f'-Wl,-rpath,{qt}/lib', '-lQt6Gui', '-lQt6Core', '-o', str(output)]
subprocess.run(command, check=True)
print(f'Native oracle: {output}\nVicinae revision: {revision}\nReference sources: {work}')
