/* Каталог тегов Stable Diffusion. Интерфейс — на русском, значения для промпта — на английском. */
const PROMPT_DATA = {
  defaults: {
    subject: ["adult person"],
    age: ["young adult"],
    pose: ["standing"],
    framing: ["full body shot"],
    angle: ["eye-level shot"],
    background: ["simple neutral studio background"],
    lighting: ["soft diffused lighting"],
    style: ["photorealistic"],
    quality: ["highly detailed", "sharp focus"]
  },
  negative: "low quality, worst quality, low resolution, blurry, out of focus, jpeg artifacts, watermark, text, logo, bad anatomy, bad proportions, deformed hands, extra fingers, missing fingers, fused fingers, extra limbs, duplicate, cropped, out of frame",
  categories: [
    {
      id: "subject", group: "identity", title: "Персонаж", hint: "Кто изображён и сколько людей в кадре", max: 1,
      options: [
        ["Взрослый человек", "adult person"], ["Взрослая женщина", "adult woman"], ["Взрослый мужчина", "adult man"],
        ["Андрогинная внешность", "androgynous adult"], ["Небинарный персонаж", "non-binary adult"],
        ["Пожилая женщина", "elderly woman"], ["Пожилой мужчина", "elderly man"],
        ["Два взрослых человека", "two adults"], ["Пара", "adult couple"], ["Небольшая группа взрослых", "small group of adults"],
        ["Портретная модель", "portrait model"], ["Модель в полный рост", "full-body fashion model"]
      ]
    },
    {
      id: "age", group: "identity", title: "Возраст", hint: "Уточнение возраста персонажа (только взрослые)", max: 1,
      options: [
        ["Молодой взрослый", "young adult"], ["Около 25 лет", "in their mid-twenties"], ["Около 30 лет", "in their early thirties"],
        ["Около 35 лет", "in their mid-thirties"], ["Около 40 лет", "in their early forties"],
        ["Около 45 лет", "in their mid-forties"], ["Около 50 лет", "in their early fifties"],
        ["Зрелый взрослый", "middle-aged adult"], ["Пожилой взрослый", "older adult"], ["Пожилой человек", "elderly"]
      ]
    },
    {
      id: "appearance_type", group: "appearance", title: "Внешний тип", hint: "Общие визуальные особенности внешности — используйте как ориентир, а не строгую классификацию", max: 1,
      options: [
        ["Восточноазиатская внешность", "East Asian appearance"], ["Юго-восточноазиатская внешность", "Southeast Asian appearance"],
        ["Южноазиатская внешность", "South Asian appearance"], ["Ближневосточная внешность", "Middle Eastern appearance"],
        ["Африканская внешность", "Black African appearance"], ["Североевропейская внешность", "Northern European appearance"],
        ["Южноевропейская внешность", "Southern European appearance"], ["Средиземноморская внешность", "Mediterranean appearance"],
        ["Латиноамериканская внешность", "Latino appearance"], ["Смешанное происхождение", "mixed heritage appearance"],
        ["Славянские черты внешности", "Slavic features"], ["Полинезийская внешность", "Polynesian appearance"],
        ["Коренные народы Америки", "Indigenous American appearance"]
      ]
    },
    {
      id: "distinctive_details", group: "appearance", title: "Отличительные детали", hint: "Шрамы, татуировки, пирсинг и другие узнаваемые особенности", max: 3,
      options: [
        ["Небольшой шрам на лице", "small facial scar"], ["Шрам над бровью", "scar above the eyebrow"], ["Шрам на подбородке", "chin scar"],
        ["Родимое пятно", "birthmark"], ["Выраженная родинка", "distinctive mole"], ["Веснушки на носу", "freckles across the nose"],
        ["Татуировка на предплечье", "forearm tattoo"], ["Татуировка на плече", "shoulder tattoo"], ["Татуировки на руках", "arm tattoos"],
        ["Татуировка на шее", "neck tattoo"], ["Татуировка на ключице", "collarbone tattoo"], ["Татуировка на спине", "back tattoo"],
        ["Несколько небольших татуировок", "multiple small tattoos"], ["Пирсинг носа", "nose piercing"], ["Пирсинг брови", "eyebrow piercing"],
        ["Проколотые уши", "pierced ears"], ["Растянутая мочка уха", "stretched earlobes"], ["Щель в брови", "eyebrow slit"],
        ["Ямочка на подбородке", "cleft chin"], ["Неровная линия зубов", "slightly uneven teeth"]
      ]
    },
    {
      id: "skin", group: "appearance", title: "Кожа", hint: "Тон, текстура и особенности кожи", max: 2,
      options: [
        ["Очень светлая кожа", "very fair skin"], ["Светлая кожа", "fair skin"], ["Светлая кожа с тёплым подтоном", "light warm skin tone"],
        ["Оливковая кожа", "olive skin"], ["Бежевая кожа", "beige skin"], ["Золотистый оттенок кожи", "golden skin tone"],
        ["Смуглая кожа", "tan skin"], ["Тёмно-коричневая кожа", "deep brown skin"], ["Глубокий тёмный тон кожи", "deep dark skin tone"],
        ["Естественная текстура кожи", "natural skin texture"], ["Веснушки", "freckles"], ["Родинки", "beauty marks"],
        ["Лёгкие возрастные линии", "subtle fine lines"], ["Румянец", "rosy cheeks"], ["Солнечный загар", "sun-kissed skin"],
        ["Матовая кожа", "matte skin"], ["Естественный блеск кожи", "natural skin sheen"], ["Реалистичная текстура пор", "realistic skin pores"]
      ]
    },
    {
      id: "build", group: "appearance", title: "Телосложение", hint: "Общий силуэт и пропорции фигуры", max: 2,
      options: [
        ["Стройное", "slim build"], ["Худощавое", "lean build"], ["Среднее телосложение", "average build"],
        ["Подтянутое", "toned physique"], ["Атлетичное", "athletic build"], ["Мускулистое", "muscular build"],
        ["Широкие плечи", "broad shoulders"], ["Узкие плечи", "narrow shoulders"], ["Высокий рост", "tall stature"],
        ["Невысокий рост", "short stature"], ["Миниатюрное", "petite build"], ["Коренастое", "stocky build"],
        ["Пышные формы", "curvy figure"], ["Плотное телосложение", "solid build"], ["Мягкие естественные формы", "soft natural figure"],
        ["Выразительная талия", "defined waist"], ["Длинные ноги", "long legs"], ["Пропорциональная фигура", "balanced proportions"]
      ]
    },
    {
      id: "face", group: "appearance", title: "Форма лица и черты", hint: "Форма лица, скулы, подбородок и другие детали", max: 3,
      options: [
        ["Овальное лицо", "oval face"], ["Круглое лицо", "round face"], ["Квадратная форма лица", "square face"],
        ["Сердцевидное лицо", "heart-shaped face"], ["Удлинённое лицо", "long face"], ["Выраженные скулы", "high cheekbones"],
        ["Мягкие черты лица", "soft facial features"], ["Угловатые черты лица", "angular facial features"],
        ["Выраженная линия челюсти", "defined jawline"], ["Мягкая линия челюсти", "soft jawline"],
        ["Прямой нос", "straight nose"], ["Вздернутый нос", "upturned nose"], ["Широкий нос", "wide nose"],
        ["Полные губы", "full lips"], ["Тонкие губы", "thin lips"], ["Ямочки на щеках", "dimples"],
        ["Выраженные брови", "defined eyebrows"], ["Естественные густые брови", "thick natural eyebrows"]
      ]
    },
    {
      id: "eyes", group: "appearance", title: "Глаза", hint: "Цвет, форма и выразительность глаз", max: 1,
      options: [
        ["Карие глаза", "brown eyes"], ["Тёмно-карие глаза", "dark brown eyes"], ["Голубые глаза", "blue eyes"],
        ["Светло-голубые глаза", "light blue eyes"], ["Зелёные глаза", "green eyes"], ["Серо-голубые глаза", "gray-blue eyes"],
        ["Серые глаза", "gray eyes"], ["Ореховые глаза", "hazel eyes"], ["Янтарные глаза", "amber eyes"],
        ["Тёмные глаза", "dark eyes"], ["Миндалевидные глаза", "almond-shaped eyes"], ["Круглые глаза", "round eyes"],
        ["Глубоко посаженные глаза", "deep-set eyes"], ["Слегка прищуренный взгляд", "slightly narrowed eyes"],
        ["Выразительный взгляд", "expressive eyes"], ["Естественные ресницы", "natural eyelashes"], ["Длинные ресницы", "long eyelashes"]
      ]
    },
    {
      id: "hair_color", group: "appearance", title: "Цвет волос", hint: "Основной цвет и оттенки", max: 1,
      options: [
        ["Чёрные", "black hair"], ["Тёмно-каштановые", "dark chestnut hair"], ["Каштановые", "chestnut hair"],
        ["Шоколадные", "chocolate brown hair"], ["Тёмно-русые", "dark brown hair"], ["Русые", "light brown hair"],
        ["Светло-русые", "dark blonde hair"], ["Блонд", "blonde hair"], ["Платиновый блонд", "platinum blonde hair"],
        ["Пепельный блонд", "ash blonde hair"], ["Рыжие", "red hair"], ["Медные", "copper hair"],
        ["Клубничный блонд", "strawberry blonde hair"], ["Седые", "gray hair"], ["Серебристые", "silver hair"],
        ["Окрашенные в пастельный оттенок", "pastel-colored hair"], ["Розовые", "pink hair"], ["Синие", "blue hair"],
        ["Фиолетовые", "purple hair"], ["Двухцветные", "two-tone hair"], ["Мелирование", "hair highlights"]
      ]
    },
    {
      id: "hair_style", group: "appearance", title: "Причёска", hint: "Длина, укладка и структура волос", max: 1,
      options: [
        ["Очень короткая стрижка", "very short haircut"], ["Стрижка buzz cut", "buzz cut"], ["Андеркат", "undercut hairstyle"],
        ["Короткие прямые волосы", "short straight hair"], ["Короткие волнистые волосы", "short wavy hair"],
        ["Стрижка пикси", "pixie cut"], ["Каре", "bob haircut"], ["Удлинённое каре", "long bob haircut"],
        ["Волосы до плеч", "shoulder-length hair"], ["Длинные прямые волосы", "long straight hair"],
        ["Длинные волнистые волосы", "long wavy hair"], ["Кудрявые волосы", "curly hair"], ["Очень кудрявые волосы", "coily hair"],
        ["Высокий хвост", "high ponytail"], ["Низкий хвост", "low ponytail"], ["Небрежный пучок", "messy bun"],
        ["Гладкий пучок", "sleek bun"], ["Коса", "braid"], ["Две косы", "twin braids"], ["Распущенные волосы", "hair worn down"],
        ["Зачёс назад", "slicked-back hair"], ["Боковой пробор", "side part hairstyle"], ["Чёлка", "bangs"],
        ["Волнистая чёлка", "curtain bangs"], ["Волосы растрёпаны ветром", "windblown hair"]
      ]
    },
    {
      id: "facial_hair", group: "appearance", title: "Растительность на лице", hint: "Борода, усы и щетина", max: 1,
      options: [
        ["Чисто выбритое лицо", "clean-shaven face"], ["Лёгкая щетина", "light stubble"], ["Небольшая борода", "short beard"],
        ["Густая борода", "full beard"], ["Аккуратная борода", "neatly trimmed beard"], ["Усы", "mustache"],
        ["Усы и щетина", "mustache and stubble"], ["Эспаньолка", "goatee"]
      ]
    },
    {
      id: "makeup", group: "appearance", title: "Макияж и уход", hint: "От естественного образа до выразительного макияжа", max: 2,
      options: [
        ["Без макияжа", "no makeup"], ["Естественный макияж", "natural makeup"], ["Лёгкий дневной макияж", "subtle daytime makeup"],
        ["Акцент на глаза", "emphasis on the eyes"], ["Smokey eyes", "smokey eye makeup"], ["Тонкая подводка", "subtle eyeliner"],
        ["Красная помада", "red lipstick"], ["Нюдовая помада", "nude lipstick"], ["Глянцевые губы", "glossy lips"],
        ["Матовая помада", "matte lipstick"], ["Лёгкий румянец", "soft blush"], ["Графичный макияж", "graphic makeup"],
        ["Вечерний макияж", "evening makeup"], ["Ухоженный естественный вид", "natural well-groomed appearance"]
      ]
    },
    {
      id: "expression", group: "appearance", title: "Эмоция и выражение лица", hint: "Настроение и мимика персонажа", max: 1,
      options: [
        ["Нейтральное выражение", "neutral expression"], ["Лёгкая улыбка", "gentle smile"], ["Широкая улыбка", "big smile"],
        ["Открытый смех", "laughing"], ["Серьёзное выражение", "serious expression"], ["Задумчивый вид", "thoughtful expression"],
        ["Уверенный взгляд", "confident expression"], ["Смущённая улыбка", "shy smile"], ["Удивление", "surprised expression"],
        ["Грусть", "sad expression"], ["Меланхоличное настроение", "melancholic expression"], ["Сосредоточенность", "focused expression"],
        ["Усталый взгляд", "tired expression"], ["Игривое выражение", "playful expression"], ["Спокойствие", "calm expression"],
        ["Улыбка с закрытым ртом", "closed-mouth smile"], ["Приоткрытые губы", "slightly parted lips"]
      ]
    },
    {
      id: "pose", group: "pose", title: "Поза и положение тела", hint: "Основная поза персонажа", max: 1,
      options: [
        ["Стоит прямо", "standing"], ["Стоит расслабленно", "relaxed standing pose"], ["Идёт вперёд", "walking"],
        ["Идёт, оглядываясь", "walking while looking back"], ["Сидит на стуле", "sitting on a chair"], ["Сидит на краю стула", "sitting on the edge of a chair"],
        ["Сидит, скрестив ноги", "sitting cross-legged"], ["Сидит на полу", "sitting on the floor"], ["Сидит на ступенях", "sitting on stairs"],
        ["Сидит боком", "sitting sideways"], ["Стоит, опираясь на стену", "leaning against a wall"], ["Стоит, опираясь на стол", "leaning on a table"],
        ["Прислонился к перилам", "leaning on a railing"], ["На одном колене", "kneeling on one knee"], ["Стоит на коленях", "kneeling"],
        ["Присел на корточки", "crouching"], ["Наклонился вперёд", "leaning forward"], ["Наклонился назад", "leaning back"],
        ["Лежит на спине", "lying on back"], ["Лежит на боку", "lying on side"], ["Лежит на животе", "lying on stomach"],
        ["Полулежит на диване", "reclining on a sofa"], ["Поворачивается в движении", "turning in motion"], ["Динамичная поза", "dynamic pose"],
        ["Поза в движении", "action pose"], ["Поза для fashion-съёмки", "fashion posing"]
      ]
    },
    {
      id: "hands", group: "pose", title: "Положение рук и кистей", hint: "Жесты, положение локтей и рук", max: 2,
      options: [
        ["Руки опущены вдоль тела", "arms relaxed at sides"], ["Руки скрещены на груди", "arms crossed"],
        ["Одна рука на бедре", "one hand on hip"], ["Обе руки на талии", "both hands on waist"],
        ["Руки в карманах", "hands in pockets"], ["Руки за спиной", "hands behind back"], ["Кисти сложены перед собой", "hands clasped in front"],
        ["Одна рука касается лица", "one hand touching face"], ["Рука касается волос", "hand touching hair"], ["Поправляет очки", "adjusting glasses"],
        ["Поправляет одежду", "adjusting clothes"], ["Держит телефон", "holding a phone"], ["Держит чашку", "holding a cup"],
        ["Держит книгу", "holding a book"], ["Держит сумку", "holding a bag"], ["Держит цветы", "holding flowers"],
        ["Жестикулирует во время разговора", "gesturing while talking"], ["Ладони открыты", "open palms"], ["Руки подняты над головой", "arms raised above head"],
        ["Одна рука поднята", "one arm raised"], ["Опирается рукой на поверхность", "one hand resting on a surface"],
        ["Кисти расслаблены", "relaxed hands"], ["Пальцы переплетены", "fingers interlaced"]
      ]
    },
    {
      id: "gaze", group: "pose", title: "Поворот головы и направление взгляда", hint: "Куда направлен взгляд и как повёрнута голова", max: 2,
      options: [
        ["Смотрит прямо в камеру", "looking at the camera"], ["Смотрит в сторону", "looking to the side"], ["Смотрит вниз", "looking down"],
        ["Смотрит вверх", "looking up"], ["Смотрит вдаль", "looking into the distance"], ["Смотрит через плечо", "looking over shoulder"],
        ["Взгляд из-под бровей", "looking from under brows"], ["Голова слегка наклонена", "slightly tilted head"],
        ["Голова повёрнута влево", "head turned left"], ["Голова повёрнута вправо", "head turned right"],
        ["Профиль", "profile view"], ["Три четверти", "three-quarter view"], ["Лицом к камере", "facing the camera"],
        ["Отвёл взгляд от камеры", "eyes looking away from camera"], ["Закрытые глаза", "closed eyes"]
      ]
    },
    {
      id: "outfit", group: "wardrobe", title: "Одежда", hint: "Комплекты одежды и отдельные предметы", max: 3,
      options: [
        ["Белая футболка и джинсы", "white t-shirt and jeans"], ["Чёрная футболка и тёмные джинсы", "black t-shirt and dark jeans"],
        ["Рубашка и классические брюки", "button-up shirt and tailored trousers"], ["Рубашка с закатанными рукавами", "shirt with rolled-up sleeves"],
        ["Деловой костюм", "business suit"], ["Пиджак поверх простой футболки", "blazer over a plain t-shirt"],
        ["Платье простого кроя", "simple dress"], ["Вечернее платье", "evening dress"], ["Летнее платье", "summer dress"],
        ["Кожаная куртка и джинсы", "leather jacket and jeans"], ["Джинсовая куртка", "denim jacket"],
        ["Свитер крупной вязки", "chunky knit sweater"], ["Водолазка", "turtleneck sweater"], ["Худи и свободные брюки", "hoodie and relaxed trousers"],
        ["Спортивный костюм", "tracksuit"], ["Спортивная одежда", "athletic wear"], ["Куртка-бомбер", "bomber jacket"],
        ["Длинное пальто", "long coat"], ["Тренч", "trench coat"], ["Кожаный плащ", "leather trench coat"],
        ["Льняная рубашка и светлые брюки", "linen shirt and light trousers"], ["Комбинезон", "jumpsuit"],
        ["Рабочая одежда", "workwear"], ["Уличный повседневный стиль", "casual streetwear"], ["Минималистичный монохромный образ", "minimalist monochrome outfit"],
        ["Винтажный образ", "vintage outfit"], ["Одежда в стиле smart casual", "smart casual outfit"], ["Платье и жакет", "dress and jacket"],
        ["Юбка и блузка", "skirt and blouse"], ["Топ и широкие брюки", "top and wide-leg trousers"],
        ["Слоистый повседневный образ", "layered casual outfit"], ["Одежда для холодной погоды", "cold-weather outfit"]
      ]
    },
    {
      id: "accessories", group: "wardrobe", title: "Аксессуары и украшения", hint: "Очки, головные уборы, украшения и другие детали", max: 3,
      options: [
        ["Очки в тонкой оправе", "thin-frame glasses"], ["Очки в массивной оправе", "thick-frame glasses"], ["Солнцезащитные очки", "sunglasses"],
        ["Наручные часы", "wristwatch"], ["Серьги-гвоздики", "stud earrings"], ["Крупные серьги", "statement earrings"],
        ["Тонкая цепочка", "delicate necklace"], ["Массивное ожерелье", "bold necklace"], ["Кольца на пальцах", "rings"],
        ["Браслет", "bracelet"], ["Шарф", "scarf"], ["Шапка-бини", "beanie"], ["Кепка", "baseball cap"],
        ["Шляпа с широкими полями", "wide-brim hat"], ["Ремень", "belt"], ["Небольшая сумка через плечо", "small crossbody bag"],
        ["Рюкзак", "backpack"], ["Кожаная сумка", "leather handbag"], ["Перчатки", "gloves"], ["Заколка для волос", "hair clip"],
        ["Наушники", "headphones"], ["Платок", "headscarf"], ["Галстук", "necktie"], ["Бабочка", "bow tie"]
      ]
    },
    {
      id: "framing", group: "camera", title: "Крупность плана", hint: "Сколько пространства занимает человек в кадре", max: 1,
      options: [
        ["Экстремально крупный план", "extreme close-up"], ["Крупный портрет", "close-up portrait"], ["Лицо и плечи", "head and shoulders shot"],
        ["Портрет по грудь", "chest-up portrait"], ["По пояс", "waist-up shot"], ["По бёдра", "hip-level shot"],
        ["Три четверти роста", "three-quarter body shot"], ["В полный рост", "full body shot"], ["Широкий план", "wide shot"],
        ["Общий план с окружением", "environmental portrait"], ["Детальный план", "detail shot"], ["Снимок через плечо", "over-the-shoulder shot"]
      ]
    },
    {
      id: "angle", group: "camera", title: "Угол и положение камеры", hint: "Ракурс съёмки относительно персонажа", max: 1,
      options: [
        ["На уровне глаз", "eye-level shot"], ["Немного снизу", "slightly low angle"], ["С нижнего ракурса", "low-angle shot"],
        ["Сильно снизу", "worm's-eye view"], ["Немного сверху", "slightly high angle"], ["С верхнего ракурса", "high-angle shot"],
        ["Вид строго сверху", "overhead shot"], ["Птичий полёт", "bird's-eye view"], ["На уровне земли", "ground-level shot"],
        ["Голландский наклон", "dutch angle"], ["Камера сбоку", "side angle"], ["Камера позади персонажа", "rear view"],
        ["Через плечо", "over-the-shoulder angle"], ["Фронтальный ракурс", "straight-on angle"], ["Три четверти камеры", "three-quarter camera angle"]
      ]
    },
    {
      id: "lens", group: "camera", title: "Объектив и перспектива", hint: "Характер перспективы и фокусное расстояние", max: 1,
      options: [
        ["Широкоугольный объектив 24 мм", "24mm wide-angle lens"], ["Объектив 28 мм", "28mm lens"], ["Объектив 35 мм", "35mm lens"],
        ["Естественная перспектива 50 мм", "50mm natural perspective lens"], ["Портретный объектив 85 мм", "85mm portrait lens"],
        ["Телеобъектив 105 мм", "105mm telephoto lens"], ["Макрообъектив", "macro lens"], ["Малая глубина резкости", "shallow depth of field"],
        ["Глубокая резкость", "deep depth of field"], ["Естественная перспектива без искажений", "natural perspective, minimal distortion"],
        ["Лёгкая перспектива широкого угла", "subtle wide-angle perspective"], ["Оптическое боке", "optical bokeh"]
      ]
    },
    {
      id: "composition", group: "camera", title: "Композиция кадра", hint: "Расположение объекта и визуальный баланс", max: 2,
      options: [
        ["По центру кадра", "centered composition"], ["Правило третей", "rule of thirds composition"], ["Смещение от центра", "off-center composition"],
        ["Симметричная композиция", "symmetrical composition"], ["Асимметричная композиция", "asymmetrical composition"],
        ["Много свободного пространства", "generous negative space"], ["Объект на переднем плане", "foreground framing"],
        ["Чёткий отделённый силуэт", "clear silhouette separation"], ["Съёмка сквозь предметы переднего плана", "shot through foreground elements"],
        ["Кинематографичная композиция", "cinematic composition"], ["Естественный случайный кадр", "candid composition"],
        ["Сбалансированный кадр", "balanced composition"], ["Динамичная диагональная композиция", "dynamic diagonal composition"]
      ]
    },
    {
      id: "background", group: "scene", title: "Фон и место съёмки", hint: "Где находится персонаж", max: 2,
      options: [
        ["Нейтральная студия", "simple neutral studio background"], ["Белый бесшовный фон", "seamless white background"],
        ["Серый студийный фон", "gray studio backdrop"], ["Чёрный студийный фон", "black studio backdrop"],
        ["Домашняя гостиная", "cozy living room"], ["Спальня", "bedroom interior"], ["Современная кухня", "modern kitchen"],
        ["Домашний кабинет", "home office"], ["Офис", "modern office interior"], ["Кафе", "cozy cafe interior"],
        ["Ресторан", "restaurant interior"], ["Бар", "bar interior"], ["Улица европейского города", "European city street"],
        ["Современный городской центр", "modern downtown street"], ["Узкая старая улочка", "old narrow street"],
        ["Парк", "city park"], ["Лес", "forest"], ["Берег моря", "seaside"], ["Песчаный пляж", "sandy beach"],
        ["Горы", "mountain landscape"], ["Загородный дом", "country house"], ["Лофт с кирпичными стенами", "brick-wall loft"],
        ["Фотостудия с циклорамой", "photo studio cyclorama"], ["Городская крыша", "urban rooftop"],
        ["Станция метро", "subway station"], ["Железнодорожная платформа", "train platform"],
        ["Библиотека", "library interior"], ["Музей или галерея", "museum or gallery"], ["Спортивный зал", "gym interior"],
        ["Бассейн", "swimming pool"], ["Промышленное пространство", "industrial location"], ["Улица ночью", "city street at night"]
      ]
    },
    {
      id: "props", group: "scene", title: "Предметы и детали окружения", hint: "Что находится рядом с персонажем", max: 3,
      options: [
        ["Стул", "chair"], ["Кресло", "armchair"], ["Диван", "sofa"], ["Стол", "table"], ["Книжная полка", "bookshelf"],
        ["Книги", "books"], ["Кружка кофе", "coffee mug"], ["Букет цветов", "bouquet of flowers"], ["Комнатные растения", "indoor plants"],
        ["Окно с дневным светом", "window with daylight"], ["Шторы", "curtains"], ["Зеркало", "mirror"], ["Настольная лампа", "table lamp"],
        ["Уличные фонари", "street lights"], ["Неоновые вывески", "neon signs"], ["Автомобиль", "car"], ["Велосипед", "bicycle"],
        ["Зонт", "umbrella"], ["Чемодан", "suitcase"], ["Ноутбук", "laptop"], ["Камера", "camera"], ["Газета или журнал", "newspaper or magazine"],
        ["Цветочная витрина", "flower shop display"], ["Кирпичная стена", "brick wall"], ["Граффити", "graffiti wall"],
        ["Листва на переднем плане", "foliage in foreground"], ["Отражение в стекле", "reflection in glass"], ["Падающий снег", "falling snow"],
        ["Дождевые капли на стекле", "raindrops on glass"], ["Лёгкий туман", "light mist"]
      ]
    },
    {
      id: "lighting", group: "scene", title: "Освещение", hint: "Источник, направление и характер света", max: 2,
      options: [
        ["Мягкий рассеянный свет", "soft diffused lighting"], ["Естественный свет из окна", "natural window light"],
        ["Яркий дневной свет", "bright daylight"], ["Золотой час", "golden hour lighting"], ["Свет закатного солнца", "warm sunset light"],
        ["Свет раннего утра", "soft morning light"], ["Пасмурный мягкий свет", "overcast natural light"],
        ["Жёсткий солнечный свет", "hard direct sunlight"], ["Студийный свет", "professional studio lighting"],
        ["Световая схема Rembrandt", "Rembrandt lighting"], ["Боковой свет", "side lighting"], ["Контровой свет", "backlighting"],
        ["Контурный свет", "rim lighting"], ["Верхний свет", "top lighting"], ["Нижний драматичный свет", "underlighting"],
        ["Кинематографичный свет", "cinematic lighting"], ["Низкий ключ", "low-key lighting"], ["Высокий ключ", "high-key lighting"],
        ["Неоновое освещение", "neon lighting"], ["Тёплый ламповый свет", "warm practical lighting"], ["Холодный рассеянный свет", "cool diffused lighting"],
        ["Вспышка камеры", "direct camera flash"], ["Мягкий заполняющий свет", "soft fill light"], ["Пятна солнечного света", "dappled sunlight"]
      ]
    },
    {
      id: "time_weather", group: "scene", title: "Время суток и погода", hint: "Атмосфера места и погодные условия", max: 2,
      options: [
        ["Раннее утро", "early morning"], ["День", "daytime"], ["Полдень", "midday"], ["Вечер", "evening"],
        ["Сумерки", "twilight"], ["Синий час", "blue hour"], ["Ночь", "nighttime"], ["Солнечная погода", "sunny weather"],
        ["Облачное небо", "cloudy sky"], ["Пасмурный день", "overcast day"], ["Лёгкий дождь", "light rain"],
        ["После дождя", "after rain"], ["Туманное утро", "foggy morning"], ["Снегопад", "snowfall"], ["Ветреная погода", "windy weather"],
        ["Летний зной", "summer heat"], ["Осенний день", "autumn day"], ["Зимний пейзаж", "winter scenery"], ["Весеннее цветение", "spring blossoms"]
      ]
    },
    {
      id: "color_mood", group: "style", title: "Цвет и настроение", hint: "Палитра, контраст и общее ощущение изображения", max: 2,
      options: [
        ["Тёплая цветовая палитра", "warm color palette"], ["Холодная цветовая палитра", "cool color palette"],
        ["Нейтральные оттенки", "muted neutral tones"], ["Пастельные цвета", "pastel colors"], ["Насыщенные цвета", "vibrant saturated colors"],
        ["Приглушённые цвета", "desaturated colors"], ["Монохромная палитра", "monochromatic palette"], ["Чёрно-белая фотография", "black and white photography"],
        ["Высокий контраст", "high contrast"], ["Мягкий низкий контраст", "soft low contrast"], ["Кинематографичный teal and orange", "cinematic teal and orange color grading"],
        ["Атмосферный и меланхоличный тон", "moody melancholic atmosphere"], ["Светлое воздушное настроение", "bright airy mood"],
        ["Уютная атмосфера", "cozy atmosphere"], ["Драматичное настроение", "dramatic mood"], ["Минималистичный стиль", "minimalist aesthetic"],
        ["Ретро-плёнка", "vintage film color grading"], ["Естественные реалистичные цвета", "natural realistic colors"]
      ]
    },
    {
      id: "style", group: "style", title: "Визуальный стиль", hint: "Выберите основной тип изображения", max: 1,
      options: [
        ["Фотореализм", "photorealistic"], ["Сырая фотография без ретуши", "raw unretouched photograph"], ["Профессиональная портретная фотография", "professional portrait photography"],
        ["Редакционная fashion-фотография", "editorial fashion photography"], ["Уличная фотография", "street photography"], ["Документальная фотография", "documentary photography"],
        ["Кинематографичный кадр", "cinematic film still"], ["Аналоговая плёночная фотография", "analog film photography"],
        ["Аниме", "anime style"], ["Манга", "manga style"], ["Иллюстрация", "digital illustration"], ["Концепт-арт", "concept art"],
        ["Полуреалистичный рисунок", "semi-realistic art"], ["Акварель", "watercolor painting"], ["Масляная живопись", "oil painting"],
        ["Графитовый скетч", "graphite sketch"], ["Комикс", "comic book art"], ["3D-рендер", "3D render"], ["Стилизованный 3D", "stylized 3D render"],
        ["Пиксель-арт", "pixel art"], ["Винтажная иллюстрация", "vintage illustration"], ["Фэнтези-арт", "fantasy art"]
      ]
    },
    {
      id: "quality", group: "style", title: "Качество и детализация", hint: "Дополнительные положительные теги качества", max: 4,
      options: [
        ["Высокая детализация", "highly detailed"], ["Резкий фокус", "sharp focus"], ["Профессиональная фотография", "professional photography"],
        ["Высокое разрешение", "high resolution"], ["Детализированная фактура ткани", "detailed fabric texture"],
        ["Естественная текстура кожи", "natural skin texture"], ["Реалистичные глаза", "realistic eyes"], ["Точная анатомия", "accurate anatomy"],
        ["Детализированные руки", "detailed hands"], ["Сложная светотеневая проработка", "intricate light and shadow"],
        ["Тонкие детали", "fine details"], ["Естественная цветопередача", "natural color grading"],
        ["Профессиональная цветокоррекция", "professional color grading"], ["Чистое изображение", "clean image"],
        ["Фотореалистичные детали", "photorealistic details"], ["Текстура аналоговой плёнки", "subtle film grain"]
      ]
    }
  ]
};