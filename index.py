FILE_NAME = "data.json"
with open(FILE_NAME, "a", encoding="utf-8"):
    pass
print("Файл створено або вже існує.")
# 'w' - запис (перезаписує, якщо файл існує), 'a' - додавання
with open('data.json', 'w', encoding='utf-8') as f:
    f.write('Привіт, світ!\n')
    f.write('Це новий рядок у файлі.')
# Файл автоматично закриється
