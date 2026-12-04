/* CEMV — traduction multilingue du site (FR · EN · ES · PT · AR · ZH)
   Un seul fichier, chargé par toutes les pages publiques.
   - Le français reste la langue source écrite dans les pages.
   - Le choix de langue est mémorisé (localStorage) et suivi de page en page.
   - Les textes ajoutés dynamiquement (Supabase, filtres, messages d'erreur…) sont traduits
     automatiquement dès qu'ils apparaissent dans la page.
   - Pour ajouter une phrase : ajouter une ligne dans ROWS. Pour ajouter une langue :
     ajouter une entrée dans LANGS et une colonne à chaque ligne de ROWS.
   - Tout ce qui n'est pas dans le dictionnaire (contenu de la base de données, dates, noms…) est
     traduit automatiquement (service Google Translate, repli MyMemory), avec cache dans le navigateur.
     Nécessite que le visiteur ait accès à Internet. */
(function () {
  'use strict';

  var LANGS = [
    { c: 'fr', label: 'Français', short: 'FR' },
    { c: 'en', label: 'English', short: 'EN' },
    { c: 'es', label: 'Español', short: 'ES' },
    { c: 'pt', label: 'Português', short: 'PT' },
    { c: 'ar', label: 'العربية', short: 'AR', rtl: true },
    { c: 'zh', label: '中文', short: '中文' }
  ];
  var IDX = { fr: 0, en: 1, es: 2, pt: 3, ar: 4, zh: 5 };

  /* [français, en, es, pt, ar, zh] */
  var ROWS = [
    /* ----- Navigation / en-tête ----- */
    ['Accueil', 'Home', 'Inicio', 'Início', 'الرئيسية', '首页'],
    ['Le CEMV', 'About CEMV', 'El CEMV', 'O CEMV', 'عن المركز', '关于CEMV'],
    ['Recherche', 'Research', 'Investigación', 'Pesquisa', 'البحث', '研究'],
    ['Projets', 'Projects', 'Proyectos', 'Projetos', 'المشاريع', '项目'],
    ['Vecteurs', 'Vectors', 'Vectores', 'Vetores', 'النواقل', '病媒'],
    ['Publications', 'Publications', 'Publicaciones', 'Publicações', 'المنشورات', '出版物'],
    ['Nos domaines', 'Our fields', 'Nuestros ámbitos', 'Nossas áreas', 'مجالاتنا', '我们的领域'],
    ['Actualités', 'News', 'Noticias', 'Notícias', 'الأخبار', '新闻动态'],
    ['Galerie', 'Gallery', 'Galería', 'Galeria', 'معرض الصور', '图库'],
    ['Contact', 'Contact', 'Contacto', 'Contacto', 'اتصل بنا', '联系我们'],
    ['Espace membre', 'Member area', 'Área de miembros', 'Área de membros', 'فضاء الأعضاء', '会员专区'],
    ['Administration', 'Administration', 'Administración', 'Administração', 'الإدارة', '管理'],
    ['Retour à l\'accueil', 'Back to home', 'Volver al inicio', 'Voltar ao início', 'العودة إلى الرئيسية', '返回首页'],
    ['Retour au site', 'Back to site', 'Volver al sitio', 'Voltar ao site', 'العودة إلى الموقع', '返回网站'],
    ['Retour à la connexion', 'Back to sign-in', 'Volver al inicio de sesión', 'Voltar ao login', 'العودة إلى تسجيل الدخول', '返回登录'],
    ['RECHERCHE · SANTÉ · ENVIRONNEMENT', 'RESEARCH · HEALTH · ENVIRONMENT', 'INVESTIGACIÓN · SALUD · MEDIO AMBIENTE', 'PESQUISA · SAÚDE · AMBIENTE', 'البحث · الصحة · البيئة', '研究 · 健康 · 环境'],
    ['Choix de la langue', 'Choose language', 'Elegir idioma', 'Escolher idioma', 'اختيار اللغة', '选择语言'],
    ['Rechercher', 'Search', 'Buscar', 'Pesquisar', 'بحث', '搜索'],
    ['Fermer', 'Close', 'Cerrar', 'Fechar', 'إغلاق', '关闭'],
    ['Précédente', 'Previous', 'Anterior', 'Anterior', 'السابق', '上一张'],
    ['Suivante', 'Next', 'Siguiente', 'Seguinte', 'التالي', '下一张'],
    ['Photo agrandie', 'Enlarged photo', 'Foto ampliada', 'Foto ampliada', 'صورة مكبّرة', '放大照片'],
    ['S\'inscrire', 'Sign up', 'Registrarse', 'Inscrever-se', 'التسجيل', '注册'],

    /* ----- Pied de page ----- */
    ['Centre d\'Entomologie Médicale et Vétérinaire', 'Centre for Medical and Veterinary Entomology', 'Centro de Entomología Médica y Veterinaria', 'Centro de Entomologia Médica e Veterinária', 'مركز علم الحشرات الطبية والبيطرية', '医学与兽医昆虫学中心'],
    ['Centre d\'Entomologie Médicale et Vétérinaire — au service de la recherche sur les vecteurs de maladies en Afrique.', 'Centre for Medical and Veterinary Entomology — advancing research on disease vectors in Africa.', 'Centro de Entomología Médica y Veterinaria — al servicio de la investigación sobre los vectores de enfermedades en África.', 'Centro de Entomologia Médica e Veterinária — ao serviço da investigação sobre vetores de doenças em África.', 'مركز علم الحشرات الطبية والبيطرية — في خدمة البحث حول نواقل الأمراض في أفريقيا.', '医学与兽医昆虫学中心——致力于非洲病媒疾病研究。'],
    ['Liens utiles', 'Useful links', 'Enlaces útiles', 'Links úteis', 'روابط مفيدة', '实用链接'],
    ['Nous contacter', 'Contact us', 'Contáctenos', 'Contacte-nos', 'اتصل بنا', '联系我们'],
    ['Responsable : Prof Touré Mahama', 'Head: Prof Touré Mahama', 'Responsable: Prof. Touré Mahama', 'Responsável: Prof. Touré Mahama', 'المسؤول: الأستاذ توري ماهاما', '负责人：Touré Mahama 教授'],
    ['Suivez-nous', 'Follow us', 'Síganos', 'Siga-nos', 'تابعونا', '关注我们'],
    ['Retrouvez le CEMV sur les réseaux sociaux et dans nos publications scientifiques.', 'Find CEMV on social media and in our scientific publications.', 'Encuentre al CEMV en las redes sociales y en nuestras publicaciones científicas.', 'Encontre o CEMV nas redes sociais e nas nossas publicações científicas.', 'تجدون المركز على مواقع التواصل الاجتماعي وفي منشوراتنا العلمية.', '在社交媒体和我们的科学出版物中找到CEMV。'],
    ['Restez informé(e)', 'Stay informed', 'Manténgase informado/a', 'Mantenha-se informado(a)', 'ابقوا على اطلاع', '保持关注'],
    ['Recevez nos dernières actualités et publications.', 'Get our latest news and publications.', 'Reciba nuestras últimas noticias y publicaciones.', 'Receba as nossas últimas notícias e publicações.', 'احصلوا على آخر أخبارنا ومنشوراتنا.', '获取我们的最新动态和出版物。'],
    ['Votre adresse e-mail', 'Your email address', 'Su correo electrónico', 'O seu e-mail', 'عنوان بريدك الإلكتروني', '您的电子邮箱'],
    ['© 2025 CEMV — Centre d\'Entomologie Médicale et Vétérinaire. Tous droits réservés.', '© 2025 CEMV — Centre for Medical and Veterinary Entomology. All rights reserved.', '© 2025 CEMV — Centro de Entomología Médica y Veterinaria. Todos los derechos reservados.', '© 2025 CEMV — Centro de Entomologia Médica e Veterinária. Todos os direitos reservados.', '© 2025 CEMV — مركز علم الحشرات الطبية والبيطرية. جميع الحقوق محفوظة.', '© 2025 CEMV — 医学与兽医昆虫学中心。保留所有权利。'],
    ['Mentions légales', 'Legal notice', 'Aviso legal', 'Aviso legal', 'إشعار قانوني', '法律声明'],
    ['Politique de confidentialité', 'Privacy policy', 'Política de privacidad', 'Política de privacidade', 'سياسة الخصوصية', '隐私政策'],
    ['Plan du site', 'Sitemap', 'Mapa del sitio', 'Mapa do site', 'خريطة الموقع', '网站地图'],

    /* ----- Accueil ----- */
    ['SCIENCE · INNOVATION · SANTÉ · DURABILITÉ', 'SCIENCE · INNOVATION · HEALTH · SUSTAINABILITY', 'CIENCIA · INNOVACIÓN · SALUD · SOSTENIBILIDAD', 'CIÊNCIA · INOVAÇÃO · SAÚDE · SUSTENTABILIDADE', 'العلم · الابتكار · الصحة · الاستدامة', '科学 · 创新 · 健康 · 可持续'],
    ['Comprendre les insectes pour une meilleure santé', 'Understanding insects for better', 'Comprender los insectos para una mejor salud', 'Compreender os insetos para uma melhor saúde', 'فهم الحشرات من أجل صحة أفضل', '了解昆虫，促进更好的健康'],
    ['humaine et animale', 'human and animal health', 'humana y animal', 'humana e animal', 'للإنسان والحيوان', '人类与动物'],
    ['Le Centre d\'Entomologie Médicale et Vétérinaire (CEMV) œuvre pour la recherche, la surveillance et la lutte contre les vecteurs de maladies, au service des populations et des animaux.', 'The Centre for Medical and Veterinary Entomology (CEMV) works on research, surveillance and vector control, serving both people and animals.', 'El Centro de Entomología Médica y Veterinaria (CEMV) trabaja en la investigación, la vigilancia y la lucha contra los vectores de enfermedades, al servicio de las personas y los animales.', 'O Centro de Entomologia Médica e Veterinária (CEMV) trabalha na investigação, vigilância e controlo de vetores de doenças, ao serviço das pessoas e dos animais.', 'يعمل مركز علم الحشرات الطبية والبيطرية (CEMV) في مجال البحث والمراقبة ومكافحة نواقل الأمراض، خدمةً للسكان والحيوانات.', '医学与兽医昆虫学中心（CEMV）致力于病媒疾病的研究、监测与防控，服务于人类和动物。'],
    ['Découvrir le CEMV', 'Discover CEMV', 'Descubrir el CEMV', 'Descobrir o CEMV', 'اكتشفوا المركز', '了解CEMV'],
    ['Nos recherches', 'Our research', 'Nuestras investigaciones', 'As nossas pesquisas', 'أبحاثنا', '我们的研究'],
    ['Des vecteurs mieux connus, des maladies mieux contrôlées', 'Vectors better understood, diseases better controlled', 'Vectores mejor conocidos, enfermedades mejor controladas', 'Vetores mais bem conhecidos, doenças mais bem controladas', 'نواقل أفضل فهماً، وأمراض أفضل سيطرة', '更了解病媒，更有效控制疾病'],
    ['Recherche scientifique', 'Scientific research', 'Investigación científica', 'Pesquisa científica', 'البحث العلمي', '科学研究'],
    ['Étudier les vecteurs et les agents pathogènes.', 'Studying vectors and pathogens.', 'Estudiar los vectores y los agentes patógenos.', 'Estudar os vetores e os agentes patogénicos.', 'دراسة النواقل والعوامل الممرضة.', '研究病媒和病原体。'],
    ['Surveillance entomologique', 'Entomological surveillance', 'Vigilancia entomológica', 'Vigilância entomológica', 'المراقبة الحشرية', '昆虫学监测'],
    ['Suivre l\'évolution des populations de vecteurs et des résistances.', 'Tracking vector populations and resistance.', 'Seguir la evolución de las poblaciones de vectores y de las resistencias.', 'Acompanhar a evolução das populações de vetores e das resistências.', 'متابعة تطور مجموعات النواقل ومقاومتها.', '跟踪病媒种群和抗性的变化。'],
    ['Santé publique et animale', 'Public and animal health', 'Salud pública y animal', 'Saúde pública e animal', 'الصحة العامة والحيوانية', '公共卫生与动物健康'],
    ['Contribuer à la prévention des zoonoses.', 'Helping prevent zoonotic diseases.', 'Contribuir a la prevención de las zoonosis.', 'Contribuir para a prevenção das zoonoses.', 'المساهمة في الوقاية من الأمراض الحيوانية المنشأ.', '助力预防人畜共患病。'],
    ['Environnement', 'Environment', 'Medio ambiente', 'Ambiente', 'البيئة', '环境'],
    ['Préserver les écosystèmes et la biodiversité.', 'Preserving ecosystems and biodiversity.', 'Preservar los ecosistemas y la biodiversidad.', 'Preservar os ecossistemas e a biodiversidade.', 'الحفاظ على النظم البيئية والتنوع البيولوجي.', '保护生态系统和生物多样性。'],
    ['Formation & expertise', 'Training & expertise', 'Formación y experiencia', 'Formação e competência', 'التكوين والخبرة', '培训与专业能力'],
    ['Former les chercheurs et les étudiants dans leur domaine, renforcer les capacités.', 'Training researchers and students in their field, building capacity.', 'Formar a investigadores y estudiantes en su ámbito y reforzar las capacidades.', 'Formar investigadores e estudantes na sua área e reforçar as capacidades.', 'تكوين الباحثين والطلبة في مجالهم وتعزيز القدرات.', '培养研究人员和学生，提升能力建设。'],
    ['Former les chercheurs et les étudiants dans leur domaine.', 'Training researchers and students in their field.', 'Formar a investigadores y estudiantes en su ámbito.', 'Formar investigadores e estudantes na sua área.', 'تكوين الباحثين والطلبة في مجالهم.', '培养各领域的研究人员和学生。'],
    ['Partenariats', 'Partnerships', 'Alianzas', 'Parcerias', 'الشراكات', '合作伙伴'],
    ['Collaborer pour un impact durable.', 'Collaborating for lasting impact.', 'Colaborar para un impacto duradero.', 'Colaborar para um impacto duradouro.', 'التعاون من أجل أثر مستدام.', '携手创造持久影响。'],
    ['Collaborer pour un impact durable avec des institutions internationales.', 'Collaborating for lasting impact with international institutions.', 'Colaborar para un impacto duradero con instituciones internacionales.', 'Colaborar para um impacto duradouro com instituições internacionais.', 'التعاون من أجل أثر مستدام مع مؤسسات دولية.', '与国际机构携手创造持久影响。'],
    ['La recherche au service de la santé de tous', 'Research serving everyone\'s health', 'La investigación al servicio de la salud de todos', 'A investigação ao serviço da saúde de todos', 'البحث في خدمة صحة الجميع', '研究服务于全民健康'],
    ['À PROPOS DU CEMV', 'ABOUT CEMV', 'ACERCA DEL CEMV', 'SOBRE O CEMV', 'نبذة عن المركز', '关于CEMV'],
    ['Un centre de recherche d\'excellence', 'A centre of research excellence', 'Un centro de investigación de excelencia', 'Um centro de investigação de excelência', 'مركز بحثي متميّز', '卓越的研究中心'],
    ['Le Centre d\'Entomologie Médicale et Vétérinaire (CEMV) est une unité de recherche spécialisée dans l\'étude des insectes et arthropodes vecteurs de maladies humaines et animales.', 'The Centre for Medical and Veterinary Entomology (CEMV) is a research unit specialised in the study of insects and arthropods that carry human and animal diseases.', 'El Centro de Entomología Médica y Veterinaria (CEMV) es una unidad de investigación especializada en el estudio de los insectos y artrópodos vectores de enfermedades humanas y animales.', 'O Centro de Entomologia Médica e Veterinária (CEMV) é uma unidade de investigação especializada no estudo de insetos e artrópodes vetores de doenças humanas e animais.', 'مركز علم الحشرات الطبية والبيطرية (CEMV) وحدة بحثية متخصصة في دراسة الحشرات والمفصليات الناقلة للأمراض البشرية والحيوانية.', '医学与兽医昆虫学中心（CEMV）是一个专门研究传播人类和动物疾病的昆虫及节肢动物的研究机构。'],
    ['Notre mission est de produire des connaissances scientifiques, de développer des solutions innovantes et de contribuer à la lutte contre les maladies vectorielles en Afrique et dans le monde.', 'Our mission is to produce scientific knowledge, develop innovative solutions and help fight vector-borne diseases across Africa and beyond.', 'Nuestra misión es producir conocimiento científico, desarrollar soluciones innovadoras y contribuir a la lucha contra las enfermedades transmitidas por vectores en África y en el mundo.', 'A nossa missão é produzir conhecimento científico, desenvolver soluções inovadoras e contribuir para o combate às doenças transmitidas por vetores em África e no mundo.', 'تتمثل مهمتنا في إنتاج المعرفة العلمية وتطوير حلول مبتكرة والمساهمة في مكافحة الأمراض المنقولة بالنواقل في أفريقيا والعالم.', '我们的使命是产出科学知识、开发创新方案，并为非洲乃至全球的病媒传播疾病防控作出贡献。'],
    ['Notre mission est de produire des connaissances scientifiques, de développer des solutions innovantes et de contribuer à la lutte contre les maladies vectorielles en Afrique et dans le monde. Le CEMV forme également des chercheurs et des étudiants dans leur domaine, renforçant ainsi les capacités scientifiques locales.', 'Our mission is to produce scientific knowledge, develop innovative solutions and help fight vector-borne diseases across Africa and beyond. CEMV also trains researchers and students in their field, strengthening local scientific capacity.', 'Nuestra misión es producir conocimiento científico, desarrollar soluciones innovadoras y contribuir a la lucha contra las enfermedades transmitidas por vectores en África y en el mundo. El CEMV también forma a investigadores y estudiantes en su ámbito, reforzando así las capacidades científicas locales.', 'A nossa missão é produzir conhecimento científico, desenvolver soluções inovadoras e contribuir para o combate às doenças transmitidas por vetores em África e no mundo. O CEMV forma também investigadores e estudantes na sua área, reforçando assim as capacidades científicas locais.', 'تتمثل مهمتنا في إنتاج المعرفة العلمية وتطوير حلول مبتكرة والمساهمة في مكافحة الأمراض المنقولة بالنواقل في أفريقيا والعالم. كما يكوّن المركز الباحثين والطلبة في مجالهم، مما يعزز القدرات العلمية المحلية.', '我们的使命是产出科学知识、开发创新方案，并为非洲乃至全球的病媒传播疾病防控作出贡献。CEMV还培养各领域的研究人员和学生，增强本地科研能力。'],
    ['En savoir plus →', 'Learn more →', 'Saber más →', 'Saber mais →', 'اعرف المزيد →', '了解更多 →'],
    ['ans d\'expérience', 'years of experience', 'años de experiencia', 'anos de experiência', 'سنة من الخبرة', '年经验'],
    ['chercheurs et experts', 'researchers and experts', 'investigadores y expertos', 'investigadores e especialistas', 'باحثون وخبراء', '研究人员与专家'],
    ['publications scientifiques', 'scientific publications', 'publicaciones científicas', 'publicações científicas', 'منشورات علمية', '科学出版物'],
    ['publications', 'publications', 'publicaciones', 'publicações', 'منشورات', '篇出版物'],
    ['partenaires internationaux', 'international partners', 'socios internacionales', 'parceiros internacionais', 'شركاء دوليون', '国际合作伙伴'],
    ['NOS DOMAINES DE RECHERCHE', 'OUR RESEARCH FIELDS', 'NUESTROS ÁMBITOS DE INVESTIGACIÓN', 'AS NOSSAS ÁREAS DE PESQUISA', 'مجالات بحثنا', '我们的研究领域'],
    ['Des thématiques au cœur de notre mission', 'Themes at the heart of our mission', 'Temáticas en el corazón de nuestra misión', 'Temas no centro da nossa missão', 'محاور في صميم مهمتنا', '我们使命的核心主题'],
    ['Voir tous nos domaines →', 'See all our fields →', 'Ver todos nuestros ámbitos →', 'Ver todas as nossas áreas →', 'عرض جميع مجالاتنا →', '查看所有领域 →'],
    ['Paludisme et maladies à transmission vectorielle', 'Malaria and vector-borne diseases', 'Paludismo y enfermedades transmitidas por vectores', 'Paludismo e doenças transmitidas por vetores', 'الملاريا والأمراض المنقولة بالنواقل', '疟疾与病媒传播疾病'],
    ['Étude des vecteurs, épidémiologie, contrôle.', 'Vector studies, epidemiology, control.', 'Estudio de los vectores, epidemiología, control.', 'Estudo dos vetores, epidemiologia, controlo.', 'دراسة النواقل والوبائيات والمكافحة.', '病媒研究、流行病学与防控。'],
    ['Maladies émergentes et réémergentes', 'Emerging and re-emerging diseases', 'Enfermedades emergentes y reemergentes', 'Doenças emergentes e reemergentes', 'الأمراض الناشئة والمعاودة الظهور', '新发与再发传染病'],
    ['Surveillance et identification des agents pathogènes.', 'Surveillance and identification of pathogens.', 'Vigilancia e identificación de los agentes patógenos.', 'Vigilância e identificação dos agentes patogénicos.', 'مراقبة العوامل الممرضة وتحديدها.', '病原体的监测与鉴定。'],
    ['Entomologie des vecteurs', 'Vector entomology', 'Entomología de los vectores', 'Entomologia dos vetores', 'علم حشرات النواقل', '病媒昆虫学'],
    ['Biologie, écologie et comportement des insectes.', 'Biology, ecology and behaviour of insects.', 'Biología, ecología y comportamiento de los insectos.', 'Biologia, ecologia e comportamento dos insetos.', 'بيولوجيا الحشرات وإيكولوجيتها وسلوكها.', '昆虫的生物学、生态学与行为。'],
    ['Santé animale', 'Animal health', 'Salud animal', 'Saúde animal', 'الصحة الحيوانية', '动物健康'],
    ['Maladies vectorielles animales et zoonoses.', 'Animal vector-borne diseases and zoonoses.', 'Enfermedades vectoriales animales y zoonosis.', 'Doenças vetoriais animais e zoonoses.', 'الأمراض الحيوانية المنقولة بالنواقل والأمراض الحيوانية المنشأ.', '动物病媒传播疾病与人畜共患病。'],
    ['Résistances aux insecticides', 'Insecticide resistance', 'Resistencia a los insecticidas', 'Resistência aos inseticidas', 'مقاومة المبيدات الحشرية', '杀虫剂抗性'],
    ['Mécanismes et stratégies de lutte durable.', 'Mechanisms and strategies for sustainable control.', 'Mecanismos y estrategias de control sostenible.', 'Mecanismos e estratégias de controlo sustentável.', 'آليات واستراتيجيات للمكافحة المستدامة.', '可持续防控的机制与策略。'],
    ['Environnement et biodiversité', 'Environment and biodiversity', 'Medio ambiente y biodiversidad', 'Ambiente e biodiversidade', 'البيئة والتنوع البيولوجي', '环境与生物多样性'],
    ['Impact des vecteurs sur les écosystèmes.', 'Impact of vectors on ecosystems.', 'Impacto de los vectores en los ecosistemas.', 'Impacto dos vetores nos ecossistemas.', 'أثر النواقل على النظم البيئية.', '病媒对生态系统的影响。'],
    ['Entomologie agricole et santé des plantes', 'Agricultural entomology & plant health', 'Entomología agrícola y sanidad vegetal', 'Entomologia agrícola e saúde das plantas', 'علم الحشرات الزراعي وصحة النباتات', '农业昆虫学与植物健康'],
    ['Insectes ravageurs, protection des cultures et santé végétale — un domaine récemment intégré aux travaux du CEMV.', 'Crop pests, plant protection and plant health — a field recently added to CEMV\'s work.', 'Insectos plaga, protección de cultivos y sanidad vegetal: un ámbito recientemente incorporado a los trabajos del CEMV.', 'Insetos-praga, proteção das culturas e saúde das plantas — uma área recentemente integrada nos trabalhos do CEMV.', 'الحشرات الضارة وحماية المحاصيل وصحة النباتات — مجال أُدرج حديثاً ضمن أعمال المركز.', '害虫、作物保护与植物健康——CEMV工作中新增的领域。'],
    ['Nouveau', 'New', 'Nuevo', 'Novo', 'جديد', '新'],
    ['ACTUALITÉS & ÉVÉNEMENTS', 'NEWS & EVENTS', 'NOTICIAS Y EVENTOS', 'NOTÍCIAS E EVENTOS', 'الأخبار والفعاليات', '新闻与活动'],
    ['Dernières actualités', 'Latest news', 'Últimas noticias', 'Últimas notícias', 'آخر الأخبار', '最新动态'],
    ['Voir toutes les actualités →', 'See all news →', 'Ver todas las noticias →', 'Ver todas as notícias →', 'عرض جميع الأخبار →', '查看全部新闻 →'],
    ['Lire la suite →', 'Read more →', 'Leer más →', 'Ler mais →', 'اقرأ المزيد →', '阅读更多 →'],
    ['PROJET PHARE', 'FLAGSHIP PROJECT', 'PROYECTO INSIGNIA', 'PROJETO EMBLEMÁTICO', 'المشروع الرائد', '旗舰项目'],
    ['ILS NOUS FONT CONFIANCE', 'THEY TRUST US', 'CONFÍAN EN NOSOTROS', 'CONFIAM EM NÓS', 'يثقون بنا', '值得信赖'],
    ['Nos partenaires', 'Our partners', 'Nuestros socios', 'Os nossos parceiros', 'شركاؤنا', '我们的合作伙伴'],
    ['Actu CEMV', 'CEMV News', 'Noticias CEMV', 'Notícias CEMV', 'أخبار CEMV', 'CEMV 动态'],

    /* ----- Bandeau défilant + actualités par défaut ----- */
    ['Identification de nouveaux gènes de résistance aux insecticides chez Aedes aegypti', 'New insecticide resistance genes identified in Aedes aegypti', 'Identificación de nuevos genes de resistencia a los insecticidas en Aedes aegypti', 'Identificação de novos genes de resistência aos inseticidas em Aedes aegypti', 'اكتشاف جينات جديدة لمقاومة المبيدات الحشرية لدى بعوض الزاعجة المصرية Aedes aegypti', '在埃及伊蚊（Aedes aegypti）中发现新的杀虫剂抗性基因'],
    ['Identification de nouveaux gènes de résistance aux insecticides chez', 'New insecticide resistance genes identified in', 'Identificación de nuevos genes de resistencia a los insecticidas en', 'Identificação de novos genes de resistência aos inseticidas em', 'اكتشاف جينات جديدة لمقاومة المبيدات الحشرية لدى', '发现新的杀虫剂抗性基因，涉及'],
    ['Aedes aegypti', 'Aedes aegypti', 'Aedes aegypti', 'Aedes aegypti', 'Aedes aegypti', 'Aedes aegypti'],
    ['Le CEMV participe au Forum sur les maladies vectorielles en Afrique de l\'Ouest', 'CEMV takes part in the West Africa Forum on vector-borne diseases', 'El CEMV participa en el Foro sobre enfermedades vectoriales en África Occidental', 'O CEMV participa no Fórum sobre doenças vetoriais na África Ocidental', 'المركز يشارك في منتدى غرب أفريقيا حول الأمراض المنقولة بالنواقل', 'CEMV参加西非病媒传播疾病论坛'],
    ['Lancement du projet de surveillance entomologique dans la région du Gbêkê', 'Launch of the entomological surveillance project in the Gbêkê region', 'Lanzamiento del proyecto de vigilancia entomológica en la región de Gbêkê', 'Lançamento do projeto de vigilância entomológica na região de Gbêkê', 'إطلاق مشروع المراقبة الحشرية في منطقة غبيكي', '在盖贝凯地区启动昆虫学监测项目'],

    /* ----- Étiquettes (actualités, statuts, galerie…) ----- */
    ['Événement', 'Event', 'Evento', 'Evento', 'فعالية', '活动'],
    ['Partenariat', 'Partnership', 'Alianza', 'Parceria', 'شراكة', '合作'],
    ['Formation', 'Training', 'Formación', 'Formação', 'تكوين', '培训'],
    ['Publication', 'Publication', 'Publicación', 'Publicação', 'منشور', '出版物'],
    ['Terrain', 'Fieldwork', 'Trabajo de campo', 'Trabalho de campo', 'عمل ميداني', '田野工作'],
    ['En cours', 'Ongoing', 'En curso', 'Em curso', 'قيد التنفيذ', '进行中'],
    ['Terminé', 'Completed', 'Finalizado', 'Concluído', 'منتهٍ', '已完成'],
    ['À venir', 'Upcoming', 'Próximamente', 'Em breve', 'قريباً', '即将开始'],
    ['Laboratoires', 'Laboratories', 'Laboratorios', 'Laboratórios', 'المخابر', '实验室'],
    ['Formations', 'Trainings', 'Formaciones', 'Formações', 'دورات التكوين', '培训活动'],
    ['Conférences', 'Conferences', 'Conferencias', 'Conferências', 'المؤتمرات', '会议'],
    ['Missions', 'Missions', 'Misiones', 'Missões', 'المهام', '任务'],
    ['Équipements', 'Equipment', 'Equipamiento', 'Equipamentos', 'التجهيزات', '设备'],
    ['Moustiques', 'Mosquitoes', 'Mosquitos', 'Mosquitos', 'البعوض', '蚊'],
    ['Tiques', 'Ticks', 'Garrapatas', 'Carraças', 'القراد', '蜱'],
    ['Mouches', 'Flies', 'Moscas', 'Moscas', 'الذباب', '蝇'],
    ['Phlébotomes', 'Sandflies', 'Flebótomos', 'Flebótomos', 'ذباب الرمل', '白蛉'],
    ['Punaises', 'Bugs', 'Chinches', 'Percevejos', 'البق', '臭虫'],
    ['Puces', 'Fleas', 'Pulgas', 'Pulgas', 'البراغيث', '跳蚤'],
    ['Poux', 'Lice', 'Piojos', 'Piolhos', 'القمل', '虱'],
    ['Autres', 'Others', 'Otros', 'Outros', 'أخرى', '其他'],
    ['Toutes', 'All', 'Todas', 'Todas', 'الكل', '全部'],
    ['Tous', 'All', 'Todos', 'Todos', 'الكل', '全部'],
    ['Toutes les années', 'All years', 'Todos los años', 'Todos os anos', 'جميع السنوات', '所有年份'],
    ['Tous les domaines', 'All fields', 'Todos los ámbitos', 'Todas as áreas', 'جميع المجالات', '所有领域'],
    ['Année', 'Year', 'Año', 'Ano', 'السنة', '年份'],
    ['Domaine', 'Field', 'Ámbito', 'Área', 'المجال', '领域'],
    ['Réinitialiser', 'Reset', 'Restablecer', 'Repor', 'إعادة تعيين', '重置'],
    ['Responsable', 'Lead', 'Responsable', 'Responsável', 'المسؤول', '负责人'],
    ['Statut', 'Status', 'Estado', 'Estado', 'الحالة', '状态'],
    ['Période', 'Period', 'Período', 'Período', 'الفترة', '期间'],
    ['Financement', 'Funding', 'Financiación', 'Financiamento', 'التمويل', '资助'],
    ['Résultats', 'Results', 'Resultados', 'Resultados', 'النتائج', '成果'],
    ['Résumé', 'Abstract', 'Resumen', 'Resumo', 'ملخص', '摘要'],
    ['Texte à venir', 'Text coming soon', 'Texto próximamente', 'Texto em breve', 'النص قريباً', '全文即将发布'],
    ['Lien en ligne', 'Online link', 'Enlace en línea', 'Link online', 'رابط إلكتروني', '在线链接'],
    ['PDF', 'PDF', 'PDF', 'PDF', 'PDF', 'PDF'],
    ['Famille', 'Family', 'Familia', 'Família', 'العائلة', '科'],
    ['Spécialité', 'Specialty', 'Especialidad', 'Especialidade', 'التخصص', '专业'],
    ['Dans le même groupe', 'In the same group', 'En el mismo grupo', 'No mesmo grupo', 'في المجموعة نفسها', '同一类群'],
    ['Maladies transmises', 'Diseases transmitted', 'Enfermedades transmitidas', 'Doenças transmitidas', 'الأمراض المنقولة', '传播的疾病'],
    ['Hôtes', 'Hosts', 'Huéspedes', 'Hospedeiros', 'العوائل', '宿主'],
    ['Caractéristiques', 'Characteristics', 'Características', 'Características', 'الخصائص', '特征'],
    ['Biographie', 'Biography', 'Biografía', 'Biografia', 'السيرة الذاتية', '简介'],
    ['E-mail', 'E-mail', 'Correo electrónico', 'E-mail', 'البريد الإلكتروني', '电子邮件'],
    ['Voir la fiche →', 'View profile →', 'Ver la ficha →', 'Ver a ficha →', 'عرض الملف →', '查看详情 →'],
    ['Voir toute la galerie →', 'See the whole gallery →', 'Ver toda la galería →', 'Ver toda a galeria →', 'عرض المعرض بالكامل →', '查看全部图库 →'],
    ['Lire l\'article →', 'Read the article →', 'Leer el artículo →', 'Ler o artigo →', 'اقرأ المقال →', '阅读文章 →'],
    ['Partager :', 'Share:', 'Compartir:', 'Partilhar:', 'مشاركة:', '分享：'],
    ['Lien copié ✓', 'Link copied ✓', 'Enlace copiado ✓', 'Link copiado ✓', 'تم نسخ الرابط ✓', '链接已复制 ✓'],
    ['Copier le lien', 'Copy link', 'Copiar enlace', 'Copiar link', 'نسخ الرابط', '复制链接'],
    ['Télécharger', 'Download', 'Descargar', 'Transferir', 'تنزيل', '下载'],
    ['Document', 'Document', 'Documento', 'Documento', 'وثيقة', '文档'],
    ['Documents à télécharger', 'Documents to download', 'Documentos para descargar', 'Documentos para transferir', 'وثائق للتنزيل', '可下载文档'],
    ['Publications associées', 'Related publications', 'Publicaciones relacionadas', 'Publicações relacionadas', 'منشورات ذات صلة', '相关出版物'],
    ['À lire aussi', 'Also read', 'Lea también', 'Leia também', 'اقرأ أيضاً', '另请阅读'],
    ['Toute l\'équipe', 'The whole team', 'Todo el equipo', 'Toda a equipa', 'الفريق كاملاً', '全体团队'],
    ['Toutes les actualités', 'All news', 'Todas las noticias', 'Todas as notícias', 'جميع الأخبار', '全部新闻'],
    ['Tous les projets', 'All projects', 'Todos los proyectos', 'Todos os projetos', 'جميع المشاريع', '全部项目'],
    ['Voir toute l\'équipe', 'See the whole team', 'Ver todo el equipo', 'Ver toda a equipa', 'عرض الفريق كاملاً', '查看全体团队'],
    ['Voir tous les projets', 'See all projects', 'Ver todos los proyectos', 'Ver todos os projetos', 'عرض جميع المشاريع', '查看全部项目'],
    ['Voir toutes les actualités', 'See all news', 'Ver todas las noticias', 'Ver todas as notícias', 'عرض جميع الأخبار', '查看全部新闻'],
    ['Retour à l\'encyclopédie', 'Back to the encyclopedia', 'Volver a la enciclopedia', 'Voltar à enciclopédia', 'العودة إلى الموسوعة', '返回百科'],

    /* ----- États de chargement / messages ----- */
    ['Chargement…', 'Loading…', 'Cargando…', 'A carregar…', 'جارٍ التحميل…', '加载中…'],
    ['Chargement des publications…', 'Loading publications…', 'Cargando publicaciones…', 'A carregar publicações…', 'جارٍ تحميل المنشورات…', '正在加载出版物…'],
    ['Chargement des actualités…', 'Loading news…', 'Cargando noticias…', 'A carregar notícias…', 'جارٍ تحميل الأخبار…', '正在加载新闻…'],
    ['Chargement des projets…', 'Loading projects…', 'Cargando proyectos…', 'A carregar projetos…', 'جارٍ تحميل المشاريع…', '正在加载项目…'],
    ['Chargement de l\'encyclopédie…', 'Loading the encyclopedia…', 'Cargando la enciclopedia…', 'A carregar a enciclopédia…', 'جارٍ تحميل الموسوعة…', '正在加载百科…'],
    ['Chargement de la galerie…', 'Loading the gallery…', 'Cargando la galería…', 'A carregar a galeria…', 'جارٍ تحميل المعرض…', '正在加载图库…'],
    ['Chargement de la fiche…', 'Loading the profile…', 'Cargando la ficha…', 'A carregar a ficha…', 'جارٍ تحميل الملف…', '正在加载详情…'],
    ['Impossible de charger les publications pour le moment.', 'Unable to load publications at the moment.', 'No se pueden cargar las publicaciones por el momento.', 'Não foi possível carregar as publicações neste momento.', 'تعذّر تحميل المنشورات حالياً.', '暂时无法加载出版物。'],
    ['Aucune publication n\'est encore en ligne.', 'No publications are online yet.', 'Aún no hay publicaciones en línea.', 'Ainda não há publicações online.', 'لا توجد منشورات على الإنترنت بعد.', '暂无在线出版物。'],
    ['Aucun résultat. Essayez d\'autres mots-clés ou réinitialisez les filtres.', 'No results. Try other keywords or reset the filters.', 'Sin resultados. Pruebe otras palabras clave o restablezca los filtros.', 'Sem resultados. Tente outras palavras-chave ou reponha os filtros.', 'لا توجد نتائج. جرّب كلمات أخرى أو أعد تعيين المرشحات.', '没有结果。请尝试其他关键词或重置筛选条件。'],
    ['Aucune publication associée pour le moment.', 'No related publications at the moment.', 'Ninguna publicación asociada por el momento.', 'Nenhuma publicação associada de momento.', 'لا توجد منشورات مرتبطة حالياً.', '暂无相关出版物。'],
    ['Correspondance automatique d\'après le nom dans la liste des auteurs.', 'Automatic match based on the name in the author list.', 'Coincidencia automática según el nombre en la lista de autores.', 'Correspondência automática com base no nome na lista de autores.', 'مطابقة تلقائية بناءً على الاسم في قائمة المؤلفين.', '根据作者名单中的姓名自动匹配。'],
    ['Cette fiche est introuvable.', 'This profile could not be found.', 'No se encuentra esta ficha.', 'Esta ficha não foi encontrada.', 'تعذّر العثور على هذا الملف.', '找不到此页面。'],
    ['Cet article est introuvable.', 'This article could not be found.', 'No se encuentra este artículo.', 'Este artigo não foi encontrado.', 'تعذّر العثور على هذا المقال.', '找不到此文章。'],
    ['Ce projet est introuvable.', 'This project could not be found.', 'No se encuentra este proyecto.', 'Este projeto não foi encontrado.', 'تعذّر العثور على هذا المشروع.', '找不到此项目。'],
    ['Les actualités seront bientôt en ligne.', 'News will be online soon.', 'Las noticias estarán en línea próximamente.', 'As notícias estarão online em breve.', 'ستتوفر الأخبار قريباً.', '新闻即将上线。'],
    ['Les projets seront bientôt en ligne.', 'Projects will be online soon.', 'Los proyectos estarán en línea próximamente.', 'Os projetos estarão online em breve.', 'ستتوفر المشاريع قريباً.', '项目即将上线。'],
    ['L\'encyclopédie sera bientôt en ligne.', 'The encyclopedia will be online soon.', 'La enciclopedia estará en línea próximamente.', 'A enciclopédia estará online em breve.', 'ستتوفر الموسوعة قريباً.', '百科即将上线。'],
    ['La galerie sera bientôt alimentée.', 'The gallery will be filled soon.', 'La galería se completará próximamente.', 'A galeria será preenchida em breve.', 'سيتم إثراء المعرض قريباً.', '图库内容即将更新。'],
    ['Aucune photo dans cette catégorie pour le moment.', 'No photos in this category yet.', 'Aún no hay fotos en esta categoría.', 'Ainda não há fotos nesta categoria.', 'لا توجد صور في هذه الفئة حالياً.', '此类别暂无照片。'],
    ['Aucun article ne correspond à votre recherche.', 'No article matches your search.', 'Ningún artículo coincide con su búsqueda.', 'Nenhum artigo corresponde à sua pesquisa.', 'لا يوجد مقال مطابق لبحثك.', '没有符合搜索条件的文章。'],
    ['Aucune fiche ne correspond à votre recherche.', 'No entry matches your search.', 'Ninguna ficha coincide con su búsqueda.', 'Nenhuma ficha corresponde à sua pesquisa.', 'لا يوجد ملف مطابق لبحثك.', '没有符合搜索条件的条目。'],
    ['Rechercher un titre, un auteur, une revue, un mot-clé…', 'Search a title, author, journal or keyword…', 'Buscar un título, autor, revista o palabra clave…', 'Pesquisar um título, autor, revista ou palavra-chave…', 'ابحث عن عنوان أو مؤلف أو مجلة أو كلمة مفتاحية…', '搜索标题、作者、期刊或关键词…'],
    ['Rechercher dans les actualités…', 'Search the news…', 'Buscar en las noticias…', 'Pesquisar nas notícias…', 'ابحث في الأخبار…', '搜索新闻…'],
    ['Rechercher un vecteur, une maladie, un hôte… (ex. paludisme, tique, bovin)', 'Search a vector, disease or host… (e.g. malaria, tick, cattle)', 'Buscar un vector, enfermedad o huésped… (p. ej. paludismo, garrapata, bovino)', 'Pesquisar um vetor, doença ou hospedeiro… (ex. paludismo, carraça, bovino)', 'ابحث عن ناقل أو مرض أو عائل… (مثال: الملاريا، القراد، الأبقار)', '搜索病媒、疾病或宿主…（如疟疾、蜱、牛）'],
    ['Bibliothèque scientifique', 'Scientific library', 'Biblioteca científica', 'Biblioteca científica', 'المكتبة العلمية', '科学文库'],
    ['Recherchez les publications, rapports et actes de conférence du CEMV par mot-clé, année ou domaine.', 'Search CEMV publications, reports and conference proceedings by keyword, year or field.', 'Busque las publicaciones, informes y actas de conferencias del CEMV por palabra clave, año o ámbito.', 'Pesquise as publicações, relatórios e atas de conferências do CEMV por palavra-chave, ano ou área.', 'ابحث في منشورات المركز وتقاريره وأعمال مؤتمراته بالكلمة المفتاحية أو السنة أو المجال.', '按关键词、年份或领域搜索CEMV的出版物、报告和会议论文集。'],

    /* ----- Titres de pages ----- */
    ['Actualités — CEMV', 'News — CEMV', 'Noticias — CEMV', 'Notícias — CEMV', 'الأخبار — CEMV', '新闻动态 — CEMV'],
    ['Article — CEMV', 'Article — CEMV', 'Artículo — CEMV', 'Artigo — CEMV', 'مقال — CEMV', '文章 — CEMV'],
    ['Contact — CEMV', 'Contact — CEMV', 'Contacto — CEMV', 'Contacto — CEMV', 'اتصل بنا — CEMV', '联系我们 — CEMV'],
    ['Connexion — CEMV', 'Sign in — CEMV', 'Iniciar sesión — CEMV', 'Iniciar sessão — CEMV', 'تسجيل الدخول — CEMV', '登录 — CEMV'],
    ['Fiche chercheur — CEMV', 'Researcher profile — CEMV', 'Ficha de investigador — CEMV', 'Ficha de investigador — CEMV', 'ملف الباحث — CEMV', '研究人员简介 — CEMV'],
    ['Fiche vecteur — CEMV', 'Vector profile — CEMV', 'Ficha de vector — CEMV', 'Ficha de vetor — CEMV', 'ملف الناقل — CEMV', '病媒简介 — CEMV'],
    ['Encyclopédie des vecteurs — CEMV', 'Vector encyclopedia — CEMV', 'Enciclopedia de vectores — CEMV', 'Enciclopédia de vetores — CEMV', 'موسوعة النواقل — CEMV', '病媒百科 — CEMV'],
    ['Galerie — CEMV', 'Gallery — CEMV', 'Galería — CEMV', 'Galeria — CEMV', 'معرض الصور — CEMV', '图库 — CEMV'],
    ['Le CEMV — CEMV', 'About CEMV — CEMV', 'El CEMV — CEMV', 'O CEMV — CEMV', 'عن المركز — CEMV', '关于CEMV — CEMV'],
    ['Nos domaines — CEMV', 'Our fields — CEMV', 'Nuestros ámbitos — CEMV', 'Nossas áreas — CEMV', 'مجالاتنا — CEMV', '我们的领域 — CEMV'],
    ['Nos projets — CEMV', 'Our projects — CEMV', 'Nuestros proyectos — CEMV', 'Os nossos projetos — CEMV', 'مشاريعنا — CEMV', '我们的项目 — CEMV'],
    ['Projet de recherche — CEMV', 'Research project — CEMV', 'Proyecto de investigación — CEMV', 'Projeto de investigação — CEMV', 'مشروع بحثي — CEMV', '研究项目 — CEMV'],
    ['Publications — CEMV', 'Publications — CEMV', 'Publicaciones — CEMV', 'Publicações — CEMV', 'المنشورات — CEMV', '出版物 — CEMV'],
    ['Recherche — CEMV', 'Research — CEMV', 'Investigación — CEMV', 'Pesquisa — CEMV', 'البحث — CEMV', '研究 — CEMV'],
    ['CEMV — Centre d\'Entomologie Médicale et Vétérinaire', 'CEMV — Centre for Medical and Veterinary Entomology', 'CEMV — Centro de Entomología Médica y Veterinaria', 'CEMV — Centro de Entomologia Médica e Veterinária', 'CEMV — مركز علم الحشرات الطبية والبيطرية', 'CEMV — 医学与兽医昆虫学中心'],

    /* ----- En-têtes de pages ----- */
    ['ACTUALITÉS', 'NEWS', 'NOTICIAS', 'NOTÍCIAS', 'الأخبار', '新闻动态'],
    ['Actualités scientifiques', 'Scientific news', 'Noticias científicas', 'Notícias científicas', 'أخبار علمية', '科学动态'],
    ['Articles, comptes rendus de terrain, formations et publications : suivez la vie scientifique du CEMV.', 'Articles, field reports, training and publications: follow the scientific life of CEMV.', 'Artículos, informes de campo, formaciones y publicaciones: siga la vida científica del CEMV.', 'Artigos, relatórios de terreno, formações e publicações: acompanhe a vida científica do CEMV.', 'مقالات وتقارير ميدانية ودورات تكوينية ومنشورات: تابعوا الحياة العلمية للمركز.', '文章、田野报告、培训和出版物：了解CEMV的科研动态。'],
    ['CONTACT', 'CONTACT', 'CONTACTO', 'CONTACTO', 'اتصل بنا', '联系我们'],
    ['Une question, un projet de collaboration ? Écrivez-nous, l\'équipe du CEMV vous répond.', 'A question, a collaboration project? Write to us, the CEMV team will answer.', '¿Una pregunta, un proyecto de colaboración? Escríbanos, el equipo del CEMV le responderá.', 'Uma questão, um projeto de colaboração? Escreva-nos, a equipa do CEMV responde-lhe.', 'هل لديكم سؤال أو مشروع تعاون؟ راسلونا وسيجيبكم فريق المركز.', '有问题或合作项目？请联系我们，CEMV团队将为您解答。'],
    ['NOUS ÉCRIRE', 'WRITE TO US', 'ESCRÍBANOS', 'ESCREVA-NOS', 'راسلونا', '给我们留言'],
    ['Contactez le CEMV', 'Contact CEMV', 'Contacte con el CEMV', 'Contacte o CEMV', 'تواصلوا مع المركز', '联系CEMV'],
    ['Nom complet', 'Full name', 'Nombre completo', 'Nome completo', 'الاسم الكامل', '姓名'],
    ['Adresse e-mail', 'Email address', 'Correo electrónico', 'Endereço de e-mail', 'البريد الإلكتروني', '电子邮箱'],
    ['Message', 'Message', 'Mensaje', 'Mensagem', 'الرسالة', '留言'],
    ['Votre nom', 'Your name', 'Su nombre', 'O seu nome', 'اسمك', '您的姓名'],
    ['Votre message...', 'Your message...', 'Su mensaje...', 'A sua mensagem...', 'رسالتك...', '您的留言...'],
    ['vous@exemple.com', 'you@example.com', 'usted@ejemplo.com', 'voce@exemplo.com', 'you@example.com', 'you@example.com'],
    ['Envoyer le message', 'Send message', 'Enviar mensaje', 'Enviar mensagem', 'إرسال الرسالة', '发送留言'],
    ['Envoi…', 'Sending…', 'Enviando…', 'A enviar…', 'جارٍ الإرسال…', '发送中…'],
    ['Merci de renseigner votre nom et votre message.', 'Please enter your name and your message.', 'Por favor, indique su nombre y su mensaje.', 'Por favor, indique o seu nome e a sua mensagem.', 'يرجى إدخال اسمك ورسالتك.', '请填写您的姓名和留言。'],
    ['Adresse e-mail invalide.', 'Invalid email address.', 'Dirección de correo no válida.', 'Endereço de e-mail inválido.', 'عنوان البريد الإلكتروني غير صالح.', '电子邮箱地址无效。'],
    ['Veuillez patienter quelques secondes avant un nouvel envoi.', 'Please wait a few seconds before sending again.', 'Espere unos segundos antes de volver a enviar.', 'Aguarde alguns segundos antes de enviar novamente.', 'يرجى الانتظار بضع ثوانٍ قبل إعادة الإرسال.', '请稍候几秒再重新发送。'],
    ['Votre message n\'a pas pu être envoyé. Écrivez-nous à contact@cemv.ci.', 'Your message could not be sent. Write to us at contact@cemv.ci.', 'No se pudo enviar su mensaje. Escríbanos a contact@cemv.ci.', 'Não foi possível enviar a sua mensagem. Escreva-nos para contact@cemv.ci.', 'تعذّر إرسال رسالتك. راسلنا على contact@cemv.ci.', '您的留言发送失败。请发邮件至 contact@cemv.ci。'],
    ['Merci, votre message a bien été envoyé.', 'Thank you, your message has been sent.', 'Gracias, su mensaje ha sido enviado.', 'Obrigado, a sua mensagem foi enviada.', 'شكراً، تم إرسال رسالتك.', '谢谢，您的留言已发送。'],
    ['Merci, votre message a bien été envoyé. L\'équipe du CEMV vous répondra rapidement.', 'Thank you, your message has been sent. The CEMV team will reply shortly.', 'Gracias, su mensaje ha sido enviado. El equipo del CEMV le responderá en breve.', 'Obrigado, a sua mensagem foi enviada. A equipa do CEMV responderá em breve.', 'شكراً، تم إرسال رسالتك. سيرد عليك فريق المركز قريباً.', '谢谢，您的留言已发送。CEMV团队将尽快回复。'],
    ['GALERIE', 'GALLERY', 'GALERÍA', 'GALERIA', 'معرض الصور', '图库'],
    ['Le CEMV en images', 'CEMV in pictures', 'El CEMV en imágenes', 'O CEMV em imagens', 'المركز بالصور', '图说CEMV'],
    ['Laboratoire, terrain, espèces étudiées : un aperçu visuel des activités du centre.', 'Laboratory, field, species studied: a visual overview of the centre\'s activities.', 'Laboratorio, campo, especies estudiadas: una visión general de las actividades del centro.', 'Laboratório, terreno, espécies estudadas: uma visão geral das atividades do centro.', 'المخبر والميدان والأنواع المدروسة: لمحة مصوّرة عن أنشطة المركز.', '实验室、野外、研究物种：中心活动的视觉概览。'],
    ['LE CEMV', 'ABOUT CEMV', 'EL CEMV', 'O CEMV', 'عن المركز', '关于CEMV'],
    ['QUI SOMMES-NOUS', 'WHO WE ARE', 'QUIÉNES SOMOS', 'QUEM SOMOS', 'من نحن', '我们是谁'],
    ['Entomologie médicale & vétérinaire', 'Medical & veterinary entomology', 'Entomología médica y veterinaria', 'Entomologia médica e veterinária', 'علم الحشرات الطبية والبيطرية', '医学与兽医昆虫学'],
    ['Notre histoire, notre mission et notre équipe au service de la recherche entomologique en Afrique de l\'Ouest.', 'Our history, our mission and our team serving entomological research in West Africa.', 'Nuestra historia, nuestra misión y nuestro equipo al servicio de la investigación entomológica en África Occidental.', 'A nossa história, a nossa missão e a nossa equipa ao serviço da investigação entomológica na África Ocidental.', 'تاريخنا ومهمتنا وفريقنا في خدمة البحث الحشري في غرب أفريقيا.', '我们的历史、使命和团队，服务于西非的昆虫学研究。'],
    ['L\'ÉQUIPE', 'THE TEAM', 'EL EQUIPO', 'A EQUIPA', 'الفريق', '团队'],
    ['NOTRE ÉQUIPE', 'OUR TEAM', 'NUESTRO EQUIPO', 'A NOSSA EQUIPA', 'فريقنا', '我们的团队'],
    ['Nos chercheurs et experts', 'Our researchers and experts', 'Nuestros investigadores y expertos', 'Os nossos investigadores e especialistas', 'باحثونا وخبراؤنا', '我们的研究人员与专家'],
    ['Équipe', 'Team', 'Equipo', 'Equipa', 'الفريق', '团队'],
    ['Les chercheurs du CEMV', 'CEMV researchers', 'Los investigadores del CEMV', 'Os investigadores do CEMV', 'باحثو المركز', 'CEMV 研究人员'],
    ['PROJETS DE RECHERCHE', 'RESEARCH PROJECTS', 'PROYECTOS DE INVESTIGACIÓN', 'PROJETOS DE INVESTIGAÇÃO', 'المشاريع البحثية', '研究项目'],
    ['Nos projets', 'Our projects', 'Nuestros proyectos', 'Os nossos projetos', 'مشاريعنا', '我们的项目'],
    ['Les programmes de recherche menés par le CEMV : objectifs, partenaires, financements et résultats.', 'Research programmes led by CEMV: objectives, partners, funding and results.', 'Los programas de investigación dirigidos por el CEMV: objetivos, socios, financiación y resultados.', 'Os programas de investigação conduzidos pelo CEMV: objetivos, parceiros, financiamento e resultados.', 'البرامج البحثية التي يقودها المركز: الأهداف والشركاء والتمويل والنتائج.', 'CEMV开展的研究项目：目标、合作伙伴、资助与成果。'],
    ['ENCYCLOPÉDIE', 'ENCYCLOPEDIA', 'ENCICLOPEDIA', 'ENCICLOPÉDIA', 'الموسوعة', '百科'],
    ['Encyclopédie des vecteurs', 'Vector encyclopedia', 'Enciclopedia de vectores', 'Enciclopédia de vetores', 'موسوعة النواقل', '病媒百科'],
    ['Moustiques, tiques, mouches… identification, distribution, maladies transmises et hôtes des principaux vecteurs.', 'Mosquitoes, ticks, flies… identification, distribution, diseases transmitted and hosts of the main vectors.', 'Mosquitos, garrapatas, moscas… identificación, distribución, enfermedades transmitidas y huéspedes de los principales vectores.', 'Mosquitos, carraças, moscas… identificação, distribuição, doenças transmitidas e hospedeiros dos principais vetores.', 'البعوض والقراد والذباب… تحديد وتوزيع والأمراض المنقولة وعوائل أهم النواقل.', '蚊、蜱、蝇……主要病媒的鉴定、分布、传播疾病与宿主。'],
    ['NOS DOMAINES', 'OUR FIELDS', 'NUESTROS ÁMBITOS', 'NOSSAS ÁREAS', 'مجالاتنا', '我们的领域'],
    ['Domaines de recherche', 'Research fields', 'Ámbitos de investigación', 'Áreas de pesquisa', 'مجالات البحث', '研究领域'],
    ['Sept thématiques de recherche', 'Seven research themes', 'Siete temáticas de investigación', 'Sete temas de pesquisa', 'سبعة محاور بحثية', '七大研究主题'],
    ['De la lutte antivectorielle à l\'entomologie agricole, découvrez l\'ensemble des domaines couverts par le CEMV.', 'From vector control to agricultural entomology, discover all the fields covered by CEMV.', 'De la lucha antivectorial a la entomología agrícola, descubra todos los ámbitos cubiertos por el CEMV.', 'Do controlo de vetores à entomologia agrícola, descubra todas as áreas abrangidas pelo CEMV.', 'من مكافحة النواقل إلى علم الحشرات الزراعي، اكتشفوا جميع المجالات التي يغطيها المركز.', '从病媒防控到农业昆虫学，了解CEMV涵盖的所有领域。'],
    ['RECHERCHE', 'RESEARCH', 'INVESTIGACIÓN', 'PESQUISA', 'البحث', '研究'],
    ['NOTRE APPROCHE', 'OUR APPROACH', 'NUESTRO ENFOQUE', 'A NOSSA ABORDAGEM', 'نهجنا', '我们的方法'],
    ['Notre approche scientifique', 'Our scientific approach', 'Nuestro enfoque científico', 'A nossa abordagem científica', 'نهجنا العلمي', '我们的科学方法'],
    ['Six axes structurent notre recherche', 'Six axes structure our research', 'Seis ejes estructuran nuestra investigación', 'Seis eixos estruturam a nossa pesquisa', 'ستة محاور تنظّم بحثنا', '六大方向构成我们的研究'],
    ['Le CEMV structure ses activités de recherche autour de six axes complémentaires, de l\'étude des vecteurs à la formation des chercheurs.', 'CEMV organises its research activities around six complementary axes, from the study of vectors to the training of researchers.', 'El CEMV estructura sus actividades de investigación en torno a seis ejes complementarios, desde el estudio de los vectores hasta la formación de investigadores.', 'O CEMV estrutura as suas atividades de pesquisa em torno de seis eixos complementares, do estudo dos vetores à formação de investigadores.', 'ينظّم المركز أنشطته البحثية حول ستة محاور متكاملة، من دراسة النواقل إلى تكوين الباحثين.', 'CEMV围绕六个互补方向开展研究，从病媒研究到研究人员培养。'],

    /* ----- Connexion ----- */
    ['Accès réservé', 'Restricted access', 'Acceso reservado', 'Acesso reservado', 'وصول مقيّد', '受限访问'],
    ['Connexion', 'Sign in', 'Iniciar sesión', 'Iniciar sessão', 'تسجيل الدخول', '登录'],
    ['Accédez à l\'espace de gestion des missions, fiches de collecte et données du centre.', 'Access the management area for missions, collection forms and centre data.', 'Acceda al espacio de gestión de misiones, fichas de recogida y datos del centro.', 'Aceda ao espaço de gestão de missões, fichas de recolha e dados do centro.', 'ادخل إلى فضاء إدارة المهام واستمارات الجمع وبيانات المركز.', '进入任务管理、采集表和中心数据管理区。'],
    ['Identifiant ou mot de passe incorrect.', 'Incorrect username or password.', 'Usuario o contraseña incorrectos.', 'Utilizador ou palavra-passe incorretos.', 'اسم المستخدم أو كلمة المرور غير صحيحة.', '用户名或密码不正确。'],
    ['Profil', 'Profile', 'Perfil', 'Perfil', 'الملف الشخصي', '身份'],
    ['Administrateur', 'Administrator', 'Administrador', 'Administrador', 'مدير', '管理员'],
    ['Chercheur / Doctorant', 'Researcher / PhD student', 'Investigador/a / Doctorando/a', 'Investigador / Doutorando', 'باحث / طالب دكتوراه', '研究人员 / 博士生'],
    ['Technicien de terrain', 'Field technician', 'Técnico de campo', 'Técnico de campo', 'تقني ميداني', '野外技术员'],
    ['Identifiant ou e-mail', 'Username or email', 'Usuario o correo electrónico', 'Utilizador ou e-mail', 'اسم المستخدم أو البريد الإلكتروني', '用户名或邮箱'],
    ['ex. m.sika@cemv.ci', 'e.g. m.sika@cemv.ci', 'p. ej. m.sika@cemv.ci', 'ex. m.sika@cemv.ci', 'مثال: m.sika@cemv.ci', '例如 m.sika@cemv.ci'],
    ['Mot de passe', 'Password', 'Contraseña', 'Palavra-passe', 'كلمة المرور', '密码'],
    ['Afficher', 'Show', 'Mostrar', 'Mostrar', 'إظهار', '显示'],
    ['Masquer', 'Hide', 'Ocultar', 'Ocultar', 'إخفاء', '隐藏'],
    ['Se souvenir de moi', 'Remember me', 'Recordarme', 'Lembrar-me', 'تذكّرني', '记住我'],
    ['Mot de passe oublié ?', 'Forgot your password?', '¿Olvidó su contraseña?', 'Esqueceu-se da palavra-passe?', 'هل نسيت كلمة المرور؟', '忘记密码？'],
    ['Se connecter', 'Sign in', 'Iniciar sesión', 'Iniciar sessão', 'تسجيل الدخول', '登录'],
    ['Connexion prête — reliez ce formulaire à votre backend pour l\'activer.', 'Sign-in ready — connect this form to your backend to activate it.', 'Inicio de sesión listo: conecte este formulario a su backend para activarlo.', 'Login pronto — ligue este formulário ao seu backend para o ativar.', 'تسجيل الدخول جاهز — اربط هذا النموذج بالخادم لتفعيله.', '登录已就绪——请将此表单连接到后端以启用。'],
    ['ou', 'or', 'o', 'ou', 'أو', '或'],
    ['Pas encore de compte ?', 'No account yet?', '¿Aún no tiene cuenta?', 'Ainda não tem conta?', 'ليس لديك حساب بعد؟', '还没有账号？'],
    ['Demander un accès', 'Request access', 'Solicitar acceso', 'Pedir acesso', 'طلب الوصول', '申请访问'],
    ['auprès de la coordination scientifique.', 'from the scientific coordination.', 'a la coordinación científica.', 'junto da coordenação científica.', 'لدى التنسيق العلمي.', '请联系科学协调处。'],
    ['Connectez-vous pour accéder à vos ressources, publications et outils réservés aux membres du CEMV.', 'Sign in to access your resources, publications and member-only CEMV tools.', 'Inicie sesión para acceder a sus recursos, publicaciones y herramientas reservadas a los miembros del CEMV.', 'Inicie sessão para aceder aos seus recursos, publicações e ferramentas reservadas aos membros do CEMV.', 'سجّل الدخول للوصول إلى مواردك ومنشوراتك وأدوات المركز المخصصة للأعضاء.', '登录以访问您的资源、出版物和CEMV会员专属工具。'],
    ['Connexion administrateur', 'Administrator sign-in', 'Acceso de administrador', 'Início de sessão de administrador', 'دخول المدير', '管理员登录'],
    ['Inscription chercheur', 'Researcher registration', 'Registro de investigadores', 'Inscrição de investigador', 'تسجيل الباحثين', '研究人员注册'],
    ['Vous êtes chercheur et n\'avez pas de compte ?', 'Are you a researcher without an account?', '¿Es investigador/a y no tiene cuenta?', 'É investigador e não tem conta?', 'هل أنت باحث وليس لديك حساب؟', '您是研究人员但还没有账号？'],
    ['Confirmer le mot de passe', 'Confirm password', 'Confirmar contraseña', 'Confirmar palavra-passe', 'تأكيد كلمة المرور', '确认密码'],
    ['Mot de passe (8 caractères minimum)', 'Password (8 characters minimum)', 'Contraseña (mínimo 8 caracteres)', 'Palavra-passe (mínimo 8 caracteres)', 'كلمة المرور (8 أحرف على الأقل)', '密码（至少8个字符）'],
    ['Envoyer ma demande', 'Send my request', 'Enviar mi solicitud', 'Enviar o meu pedido', 'إرسال طلبي', '提交申请'],
    ['Votre compte sera activé après validation par l\'administrateur du CEMV.', 'Your account will be activated after validation by the CEMV administrator.', 'Su cuenta se activará tras la validación por parte del administrador del CEMV.', 'A sua conta será ativada após validação pelo administrador do CEMV.', 'سيتم تفعيل حسابك بعد موافقة مدير المركز.', '您的账号将在CEMV管理员审核后激活。'],
    ['Accès réservé à l\'administrateur et aux chercheurs autorisés à publier du contenu.', 'Access restricted to the administrator and researchers authorised to publish content.', 'Acceso reservado al administrador y a los investigadores autorizados a publicar contenido.', 'Acesso reservado ao administrador e aos investigadores autorizados a publicar conteúdo.', 'الوصول مقتصر على المدير والباحثين المخوّلين بنشر المحتوى.', '仅限管理员和获授权发布内容的研究人员访问。'],
    ['Ahougnansou', 'Ahougnansou', 'Ahougnansou', 'Ahougnansou', 'أهوغنانسو', 'Ahougnansou']
  ];

  /* ---------- Dictionnaire normalisé ---------- */
  var norm = function (s) {
    return String(s).replace(/[  ]/g, ' ').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  };
  var D = {};
  ROWS.forEach(function (r) { D[norm(r[0])] = r; });

  var cur = 'fr';
  var T = function (key) { var r = D[key]; return r ? (r[IDX[cur]] || r[1] || key) : key; };

  /* Motifs avec nombres ou valeurs insérées dans la phrase */
  var PATTERNS = [
    [/^(\d{1,2}) (janv\.?|févr\.?|mars|avr\.?|mai|juin|juil\.?|août|sept\.?|oct\.?|nov\.?|déc\.?) (\d{4})$/i, function (m) {
      var mo = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'].indexOf(m[2].toLowerCase().replace('.', ''));
      try {
        var loc = { en: 'en-GB', es: 'es', pt: 'pt', ar: 'ar', zh: 'zh-CN' }[cur];
        return new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(+m[3], mo, +m[1]));
      } catch (e) { return null; }
    }],
    [/^Toutes? \((\d+)\)$/, function (m, fem) { return T(fem ? 'Toutes' : 'Tous') + ' (' + m[1] + ')'; }],
    [/^(\d+) publications?( sur (\d+))?$/, function (m) {
      var n = +m[1];
      var one = { en: 'publication', es: 'publicación', pt: 'publicação', ar: 'منشور', zh: '篇出版物' }[cur];
      var many = { en: 'publications', es: 'publicaciones', pt: 'publicações', ar: 'منشورات', zh: '篇出版物' }[cur];
      var of = { en: ' of ', es: ' de ', pt: ' de ', ar: ' من ', zh: ' / ' }[cur];
      return n + ' ' + (n > 1 ? many : one) + (m[3] ? of + m[3] : '');
    }],
    [/^(Famille|Spécialité|Dans le même groupe) : ([\s\S]+)$/, function (m) { return T(m[1]) + (cur === 'zh' ? '：' : ': ') + m[2]; }],
    [/^Responsable : ([\s\S]+)$/, function (m) { return T('Responsable') + (cur === 'zh' ? '：' : ': ') + m[1]; }]
  ];

  var lookup = function (core) {
    if (D[core]) return T(core);
    var i, m;
    for (i = 0; i < PATTERNS.length; i++) {
      m = core.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m, /^Toutes/.test(core));
    }
    // Symboles / emoji en tête (← ✓ + ⚠ 📚 …) : on traduit le reste
    m = core.match(/^([^\p{L}\p{N}]+)([\s\S]+)$/u);
    if (m) { var r = lookup(m[2]); if (r != null) return m[1] + r; }
    // Titres composés « A — B — CEMV » : on traduit chaque segment connu
    if (core.indexOf(' — ') > -1) {
      var parts = core.split(' — '), hit = false;
      var out = parts.map(function (p) {
        var r = D[p] ? T(p) : null;
        if (r != null) { hit = true; return r; }
        return p;
      });
      if (hit) return out.join(' — ');
    }
    return null;
  };

  var translate = function (src) {
    if (cur === 'fr') return src;
    var m = src.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = norm(m[2]);
    if (!core || !/\p{L}/u.test(core)) return src;
    var r = lookup(core);
    if (r == null) return src;
    if (cur === 'ar') r = r.replace(/^← /, '→ ').replace(/ →$/, ' ←');
    return m[1] + r + m[3];
  };
  window.CEMV_t = function (fr) { return translate(fr); };

  /* ---------- Application sur le DOM ---------- */
  var textOrig = new WeakMap();   // nœud texte -> texte français d'origine
  var attrOrig = new WeakMap();   // élément -> { attr: texte d'origine }
  var ATTRS = ['placeholder', 'alt', 'aria-label', 'title'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1, SVG: 1 };
  var busy = false;

  var textShown = new WeakMap(); // nœud -> dernière valeur écrite par nous
  var attrShown = new WeakMap();

  /* ===== Traduction automatique de secours (tout ce qui n'est pas dans le dictionnaire) ===== */
  var MT_CODE = { en: 'en', es: 'es', pt: 'pt', ar: 'ar', zh: 'zh-CN' };
  var mtCache = {}, mtLoaded = {}, mtQueue = [], mtTimer = null, mtActive = 0, mtSaveT = null, mtFail = {};
  function mtLoad(lang) {
    if (mtLoaded[lang]) return; mtLoaded[lang] = 1; mtCache[lang] = {};
    try { mtCache[lang] = JSON.parse(localStorage.getItem('cemv_mt_' + lang) || '{}') || {}; } catch (e) {}
  }
  function mtSave(lang) {
    clearTimeout(mtSaveT);
    mtSaveT = setTimeout(function () {
      try {
        var j = JSON.stringify(mtCache[lang]);
        if (j.length > 1500000) { mtCache[lang] = {}; j = '{}'; }
        localStorage.setItem('cemv_mt_' + lang, j);
      } catch (e) {}
    }, 800);
  }
  function mtEligible(text, el) {
    if (cur === 'fr') return false;
    var t = norm(text);
    if (t.length < 2 || !/\p{L}/u.test(t)) return false;
    if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(t) || /^(https?:\/\/|www\.)\S+$/i.test(t)) return false;
    if (el && el.closest && el.closest('[data-no-i18n],[class*="admin"],[id*="admin"]')) return false;
    return true;
  }
  function mtGet(text) { mtLoad(cur); return mtCache[cur][norm(text)]; }
  function mtAsk(text, lang, cb) {
    var tl = MT_CODE[lang];
    var piece = function (str, done) {
      var body = 'client=gtx&sl=auto&tl=' + tl + '&dt=t&q=' + encodeURIComponent(str);
      fetch('https://translate.googleapis.com/translate_a/single', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body
      }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { done(j[0].map(function (x) { return x[0] || ''; }).join('')); })
        .catch(function () {
          if (str.length > 450) return done(null);
          fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(str) + '&langpair=fr|' + tl)
            .then(function (r) { return r.json(); })
            .then(function (j) { var t = j && j.responseData && j.responseData.translatedText; done(t && !/MYMEMORY|QUERY LENGTH/i.test(t) ? t : null); })
            .catch(function () { done(null); });
        });
    };
    // Coupe les très longs textes sur les fins de phrase
    var chunks = [], cut = norm(text).match(/[^.!?؟。]+[.!?؟。]*\s*/g) || [text], buf = '';
    cut.forEach(function (c) { if ((buf + c).length > 1200 && buf) { chunks.push(buf); buf = ''; } buf += c; });
    if (buf) chunks.push(buf);
    var out = [], left = chunks.length, ok = true;
    chunks.forEach(function (c, i) {
      piece(c, function (t) { if (t == null) ok = false; out[i] = t; if (--left === 0) cb(ok ? out.join('') : null); });
    });
  }
  function mtQueueAdd(text, lang, apply) {
    mtQueue.push({ text: text, lang: lang, apply: apply });
    if (!mtTimer) mtTimer = setTimeout(mtFlush, 60);
  }
  function mtFlush() {
    mtTimer = null;
    var q = mtQueue; mtQueue = [];
    var groups = {};
    q.forEach(function (it) { var k = it.lang + '\u0001' + norm(it.text); (groups[k] = groups[k] || []).push(it); });
    var keys = Object.keys(groups), i = 0;
    function next() {
      while (mtActive < 6 && i < keys.length) {
        (function (k) {
          var g = groups[k], lang = g[0].lang, key = norm(g[0].text);
          mtLoad(lang);
          if (mtCache[lang][key]) { g.forEach(function (it) { it.apply(mtCache[lang][key]); }); return; }
          if (mtFail[lang + key]) return;
          mtActive++;
          mtAsk(key, lang, function (t) {
            mtActive--;
            if (t && norm(t) !== key) { mtCache[lang][key] = t; mtSave(lang); g.forEach(function (it) { it.apply(t); }); }
            else if (!t) mtFail[lang + key] = 1;
            next();
          });
        })(keys[i++]);
      }
    }
    next();
  }

  function doText(node) {
    var o = textOrig.get(node), now = node.nodeValue, shown = textShown.get(node);
    if (o === undefined || (now !== shown && now !== o)) { o = now; textOrig.set(node, o); }
    var v = translate(o);
    if (v === o && cur !== 'fr' && mtEligible(o, node.parentNode)) {
      var c = mtGet(o);
      if (c) v = (o.match(/^\s*/)[0]) + c + (o.match(/\s*$/)[0]);
      else {
        var lang = cur;
        mtQueueAdd(o, lang, function (t) {
          if (cur !== lang || textOrig.get(node) !== o || !node.parentNode) return;
          var r = o.match(/^\s*/)[0] + t + o.match(/\s*$/)[0];
          node.nodeValue = r; textShown.set(node, r);
        });
      }
    }
    if (v !== now) node.nodeValue = v;
    textShown.set(node, v);
  }
  function doAttrs(el) {
    if (!el.getAttribute) return;
    var store = attrOrig.get(el), sh = attrShown.get(el);
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      if (a === 'title' && el.tagName === 'TITLE') return;
      var now = el.getAttribute(a);
      if (!store) { store = {}; attrOrig.set(el, store); }
      if (!sh) { sh = {}; attrShown.set(el, sh); }
      var o = store[a];
      if (o === undefined || (now !== sh[a] && now !== o)) { o = now; store[a] = o; }
      var v = translate(o);
      if (v === o && cur !== 'fr' && mtEligible(o, el)) {
        var c = mtGet(o);
        if (c) v = c;
        else {
          var lang = cur;
          mtQueueAdd(o, lang, function (t) {
            if (cur !== lang || store[a] !== o) return;
            el.setAttribute(a, t); sh[a] = t;
          });
        }
      }
      if (v !== now) el.setAttribute(a, v);
      sh[a] = v;
    });
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!(root.parentNode && SKIP[root.parentNode.nodeName.toUpperCase()])) doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1) {
      if (SKIP[root.nodeName.toUpperCase()] || root.hasAttribute('data-no-i18n')) return;
      doAttrs(root);
    }
    for (var c = root.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3) doText(c);
      else if (c.nodeType === 1) walk(c);
    }
  }

  var titleOrig = null, titleSet = null;
  function doTitle() {
    if (titleOrig === null || (document.title !== titleSet && document.title !== titleOrig)) titleOrig = document.title;
    titleSet = translate(titleOrig);
    if (titleSet === titleOrig && cur !== 'fr' && mtEligible(titleOrig)) {
      var c = mtGet(titleOrig);
      if (c) titleSet = c;
      else { var lang = cur, o = titleOrig; mtQueueAdd(o, lang, function (t) { if (cur === lang && titleOrig === o) { titleSet = t; document.title = t; } }); }
    }
    if (document.title !== titleSet) document.title = titleSet;
  }

  function apply(root) {
    busy = true;
    try { walk(root || document.body); doTitle(); } finally { busy = false; }
  }

  /* Observe les contenus ajoutés après coup (Supabase, filtres, messages…) */
  var pending = false, queue = [];
  var mo = new MutationObserver(function (list) {
    if (busy) return;
    list.forEach(function (m) { for (var i = 0; i < m.addedNodes.length; i++) queue.push(m.addedNodes[i]); });
    if (pending || !queue.length) return;
    pending = true;
    Promise.resolve().then(function () {
      pending = false;
      var q = queue; queue = [];
      if (cur === 'fr') { q.forEach(function (n) { /* mémorise l'original */ walkRemember(n); }); return; }
      busy = true;
      try { q.forEach(function (n) { if (n.isConnected) walk(n); }); } finally { busy = false; }
    });
  });
  function walkRemember(n) { if (n.isConnected) walk(n); } // en français, walk ne modifie rien mais mémorise
  function titleObserve() {
    var t = document.querySelector('title');
    if (!t) return;
    new MutationObserver(function () { if (!busy) { busy = true; try { doTitle(); } finally { busy = false; } } })
      .observe(t, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- Sélecteur de langue ---------- */
  var CSS = '' +
    '.cemv-lang{position:relative;font-family:Inter,system-ui,sans-serif;}' +
    '.cemv-lang>button{display:flex;align-items:center;gap:6px;border:1px solid var(--line,#DCE8E0);background:var(--green-50,#EEF7F1);color:var(--ink,#16332A);' +
      'font:700 13px Inter,system-ui,sans-serif;padding:8px 12px;border-radius:999px;cursor:pointer;line-height:1;}' +
    '.cemv-lang>button:hover{background:var(--green-100,#DDEFE3);}' +
    '.cemv-lang>button svg{flex:none}' +
    '.cemv-lang ul{position:absolute;top:calc(100% + 8px);inset-inline-end:0;min-width:170px;margin:0;padding:6px;list-style:none;background:#fff;' +
      'border:1px solid var(--line,#DCE8E0);border-radius:14px;box-shadow:0 12px 32px rgba(14,42,31,.18);z-index:300;display:none;}' +
    '.cemv-lang.open ul{display:block;}' +
    '.cemv-lang li button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;border:0;background:transparent;cursor:pointer;' +
      'padding:9px 12px;border-radius:9px;font:500 14px Inter,system-ui,sans-serif;color:var(--ink,#16332A);text-align:start;}' +
    '.cemv-lang li button:hover{background:var(--green-50,#EEF7F1);}' +
    '.cemv-lang li button.active{background:var(--green-600,#1F7A4D);color:#fff;font-weight:700;}' +
    '.cemv-lang li small{opacity:.7;font-weight:700;font-size:11px;}' +
    'html[dir=rtl] body{text-align:start;}' +
    'html[lang=ar] body{font-family:"Segoe UI",Tahoma,"Noto Sans Arabic",Inter,system-ui,sans-serif;}' +
    'html[lang=zh] body{font-family:"PingFang SC","Microsoft YaHei","Noto Sans SC",Inter,system-ui,sans-serif;}';

  var globe = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>';
  var picker = null;

  function buildPicker() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var host = document.querySelector('.nav-actions');
    if (!host) return;
    var old = host.querySelector('.lang-switch'); if (old) old.parentNode.removeChild(old);
    picker = document.createElement('div');
    picker.className = 'cemv-lang';
    picker.setAttribute('data-no-i18n', '');
    picker.innerHTML = '<button type="button" aria-haspopup="listbox" aria-expanded="false" id="cemv-lang-btn">' + globe + '<span></span></button>' +
      '<ul role="listbox">' + LANGS.map(function (l) {
        return '<li><button type="button" role="option" data-lang="' + l.c + '" lang="' + l.c + '">' + l.label + '<small>' + l.short + '</small></button></li>';
      }).join('') + '</ul>';
    host.insertBefore(picker, host.firstChild);
    var btn = picker.querySelector('#cemv-lang-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var o = picker.classList.toggle('open'); btn.setAttribute('aria-expanded', o);
    });
    picker.querySelectorAll('li button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); picker.classList.remove('open'); });
    });
    document.addEventListener('click', function (e) { if (!picker.contains(e.target)) picker.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') picker.classList.remove('open'); });
  }

  function setLang(code, silent) {
    if (!(code in IDX)) code = 'fr';
    cur = code;
    var L = LANGS[IDX[code]];
    document.documentElement.lang = code;
    document.documentElement.dir = L.rtl ? 'rtl' : 'ltr';
    window.CEMV_LANG = code;
    try { localStorage.setItem('cemv_lang', code); } catch (e) {}
    if (picker) {
      picker.querySelector('#cemv-lang-btn span').textContent = L.short;
      picker.querySelectorAll('li button').forEach(function (b) { b.classList.toggle('active', b.dataset.lang === code); });
    }
    // Les pages qui fabriquent leur propre contenu (accueil) le refont dans la bonne langue
    if (typeof window.renderNews === 'function') window.renderNews();
    if (typeof window.renderStats === 'function') window.renderStats();
    apply(document.body);
    try { document.dispatchEvent(new CustomEvent('cemv:lang', { detail: code })); } catch (e) {}
  }
  window.CEMV_setLang = setLang;

  function detect() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && q in IDX) return q;
    try { var s = localStorage.getItem('cemv_lang'); if (s && s in IDX) return s; } catch (e) {}
    return 'fr'; // le site est d'abord en français ; le visiteur choisit sa langue
  }

  function init() {
    buildPicker();
    titleObserve();
    mo.observe(document.body, { childList: true, subtree: true });
    setLang(detect());
    var rs; var rescan = function () { clearTimeout(rs); rs = setTimeout(function () { if (cur !== 'fr') apply(document.body); }, 350); };
    document.addEventListener('click', rescan, true);
    document.addEventListener('input', rescan, true);
    setTimeout(rescan, 2500); setTimeout(rescan, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
