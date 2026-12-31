// Development-only harness. Uses the upstream Vicinae parser/resolver unchanged.
#include <iostream>
#include <memory>
#include <vector>
#include <qjsonarray.h>
#include <qjsonobject.h>
#include "theme/theme-file.hpp"

static QString hex(const QColor &c) {
  return c.name(c.alpha() == 255 ? QColor::HexRgb : QColor::HexArgb).toUpper();
}
int main(int argc, char **argv) {
  if (argc < 2) return 2;
  QJsonObject result;
  result["qtVersion"] = QT_VERSION_STR;
  if (std::string(argv[1]) == "--colors") {
    QJsonArray samples;
    for (const char *input : {"#80FF0000", "#123", "#800000FFF", "#123456789ABC", "#000000", "#315BEF", "#E4B960", "#FFFFFF", "#010203", "#FCABED"}) {
      QColor c(input);
      QJsonObject row{{"input", input}, {"literal", hex(c)}};
      QJsonArray transforms;
      for (int factor : {0, 50, 100, 110, 150, 200}) transforms.append(QJsonObject{{"factor", factor}, {"lighter", hex(c.lighter(factor))}, {"darker", hex(c.darker(factor))}});
      row["transforms"] = transforms; samples.append(row);
    }
    result["samples"] = samples;
  } else {
    std::vector<std::shared_ptr<ThemeFile>> themes;
    auto light = std::make_shared<ThemeFile>(ThemeFile::vicinaeLight());
    auto dark = std::make_shared<ThemeFile>(ThemeFile::vicinaeDark());
    for (int i = 1; i < argc; i++) {
      auto parsed = ThemeFile::fromFile(argv[i]);
      if (!parsed) { std::cerr << parsed.error() << '\n'; return 1; }
      themes.push_back(std::make_shared<ThemeFile>(parsed->file));
    }
    for (const auto &theme : themes) {
      auto parent = theme->inherits() == "vicinae-light" ? light : dark;
      for (const auto &other : themes) if (other->id() == theme->inherits()) parent = other;
      theme->setParent(parent);
    }
    QJsonObject colors;
    for (int i = 0; i < 256; i++) {
      auto semantic = static_cast<SemanticColor>(i);
      if (auto key = ThemeFile::keyFromSemantic(semantic)) colors[QString::fromStdString(*key)] = hex(themes.front()->resolve(semantic));
    }
    result["colors"] = colors;
    result["name"] = themes.front()->name();
    result["description"] = themes.front()->description();
  }
  std::cout << QJsonDocument(result).toJson(QJsonDocument::Compact).constData() << '\n';
}
