(deftheme palette "Original Yellow Pi fixture" :background-mode 'dark)
(let* ((class '((class color) (min-colors 89)))
       (bg "#121824") (fg "#E3EAF4") (accent "#4D94E5"))
  (custom-theme-set-faces
   'palette
   `(default ((((class color) (background dark)) (:background ,bg :foreground ,fg))
              (((class color) (background light)) (:background "#FAF8F2" :foreground "#202A35"))))
   `(font-lock-keyword-face ((,class (:foreground ,accent :weight bold))))
   '(font-lock-comment-face ((t (:foreground "gray55" :slant italic))))
   '(font-lock-string-face ((t (:foreground "SeaGreen3"))))
   '(region ((t (:background "#365880" :foreground "#FFFFFF" :extend t))))
   '(my-face ((t (:inherit region :underline (:color "gold") :box (:color "#888888")))))
   '(mode-line ((t (:background "#28354A" :foreground "#E3EAF4"))))))
(provide-theme 'palette)
