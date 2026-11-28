window.ROADMAP = {
  "updated": "2026-11-28",
  "branches": [
    {
      "title": "Инженерный вход",
      "nodes": [
        {
          "id": "E1",
          "title": "Python для продакшна",
          "learn": "типы и pydantic, pytest, структура пакета и uv, обработка ошибок, async на уровне «читаю и пишу»",
          "source": "Ramalho «Fluent Python», гл. по типам и протоколам; доки pytest и pydantic",
          "check": "fde-rag: типы, тесты на ключевые функции, запуск одной командой",
          "now": "fde-rag собран, тестов и типов нет (проверить)",
          "status": "part",
          "when": "дек",
          "requires": []
        },
        {
          "id": "E2",
          "title": "LLM-приложения",
          "learn": "эмбеддинги и chunking, гибридный поиск и reranking, tool use, агентный цикл, где агент ломается",
          "source": "Chip Huyen «AI Engineering» (гл. RAG и агенты); доки Anthropic по tool use",
          "check": "кейс-стади fde-rag на 1 страницу: задача → архитектура → что сравнивал → цифры",
          "now": "RAG собран 21.11, QA-агент на работе",
          "status": "part",
          "when": "дек",
          "requires": [
            "E1"
          ]
        },
        {
          "id": "E3",
          "title": "Evals",
          "learn": "golden set, error analysis, LLM-as-judge и его смещения, evals в CI",
          "source": "Huyen, гл. по evaluation; курс Anthropic по evals (пройден 23.11); блог Hamel Husain про evals",
          "check": "в кейс-стади есть таблица ошибок по типам и одно решение, которое из неё выросло",
          "now": "eval 31 вопрос, hybrid хуже vector",
          "status": "part",
          "when": "дек",
          "requires": [
            "E2"
          ]
        },
        {
          "id": "E4",
          "title": "SQL и pandas",
          "learn": "JOIN, GROUP BY, CTE, оконные функции, когорты удержания; pandas groupby/merge",
          "source": "Mode SQL Tutorial (бесплатный); доки pandas",
          "check": "когорты удержания на открытом датасете подписок, SQL и pandas дают одно число",
          "now": "не знаю, нужен замер",
          "status": "todo",
          "when": "янв",
          "requires": []
        },
        {
          "id": "E5",
          "title": "Техинтервью",
          "learn": "Python-задачи уровня easy/medium; system design LLM-приложения: данные, retrieval, evals, стоимость, латентность",
          "source": "NeetCode 150 (выборочно 40 задач); Huyen, гл. по архитектуре",
          "check": "2 mock-интервью: задача за 30 мин, дизайн за 45 мин, вслух на английском",
          "now": "—",
          "status": "todo",
          "when": "янв–фев",
          "requires": [
            "E3",
            "E4",
            "B3"
          ]
        },
        {
          "id": "E6",
          "title": "Деплой",
          "learn": "Docker, один облачный провайдер (AWS или Azure по вакансиям), CI/CD, логи и мониторинг LLM",
          "source": "доки Docker; бесплатные fundamentals-курсы провайдера (сертификат не нужен)",
          "check": "fde-rag в контейнере, запускается в облаке, eval прогоняется в CI",
          "now": "—",
          "status": "todo",
          "when": "фев",
          "requires": [
            "E5"
          ]
        },
        {
          "id": "E7",
          "title": "ML-основы",
          "learn": "supervised learning, train/val/test, утечки, precision/recall/AUC, базовые модели sklearn",
          "source": "Géron «Hands-On Machine Learning», гл. 1–3",
          "check": "одна модель классификации с честной валидацией и выводом «что значит метрика для бизнеса»",
          "now": "матбаза есть, практики нет",
          "status": "later",
          "when": "фев–мар, для QuantumBlack",
          "requires": [
            "E6"
          ]
        }
      ]
    },
    {
      "title": "Общая база",
      "nodes": [
        {
          "id": "B1",
          "title": "Структурирование",
          "learn": "MECE, issue tree, hypothesis-driven подход, 80/20, «so what»",
          "source": "Conn, McLean «Bulletproof Problem Solving», гл. 1–4; Минто, часть 1",
          "check": "дерево на незнакомую проблему: ветки не пересекаются, гипотеза сверху, 3 первых анализа названы",
          "now": "на кейсах «15 чисел в голове не держатся» (кейс №5)",
          "status": "part",
          "when": "дек",
          "requires": []
        },
        {
          "id": "B2",
          "title": "Письмо и слайды",
          "learn": "пирамида Минто, SCQ, action title, одно сообщение на слайд, какой график под какой вывод",
          "source": "Минто «Принцип пирамиды» (идёт утром); Zelazny «Say It With Charts»",
          "check": "5 слайдов по кейсу: человек не в контексте за минуту пересказывает вывод",
          "now": "Минто читается, памяток мало",
          "status": "part",
          "when": "дек–янв",
          "requires": [
            "B1"
          ]
        },
        {
          "id": "B3",
          "title": "Fit",
          "learn": "STAR, интервью о личном опыте (McKinsey PEI), резюме в консалтинговом формате",
          "source": "star-stories; страница интервью на сайте McKinsey",
          "check": "7 историй по 2–3 мин вслух на английском, два резюме готовы",
          "now": "STAR 0 из 7",
          "status": "todo",
          "when": "дек",
          "requires": []
        }
      ]
    },
    {
      "title": "Прямой вход",
      "nodes": [
        {
          "id": "S1",
          "title": "Каркасы",
          "learn": "profitability, market entry, growth, pricing, M&A, operations; как кастомизировать каркас, а не зачитывать",
          "source": "Cosentino «Case in Point»; Victor Cheng, видео LOMS; кейсы-шпаргалка",
          "check": "каркас под незнакомый кейс за 2 мин, интервьюер не слышит шаблон",
          "now": "9 кейсов, счёт 6–8/14",
          "status": "part",
          "when": "дек–янв",
          "requires": [
            "B1"
          ]
        },
        {
          "id": "S2",
          "title": "Счёт",
          "learn": "market sizing сверху и снизу, счёт в уме с нулями и процентами, чтение графиков",
          "source": "Case in Point, гл. по sizing; тренажёры счёта PrepLounge / RocketBlocks",
          "check": "10 вычислений подряд без ошибки в нулях; sizing за 5 мин с проверкой здравым смыслом",
          "now": "ошибки в нулях на A/B 25.10",
          "status": "todo",
          "when": "янв",
          "requires": [
            "S1"
          ]
        },
        {
          "id": "S3",
          "title": "Финансы",
          "learn": "✓ отчётность, модель, DCF, карта связей. Дальше: мультипликаторы и логика M&A",
          "source": "10-skills, справки learning/reference/; Damodaran «The Little Book of Valuation»",
          "check": "DCF и мультипликаторы дали разные числа, и я говорю, какому верю и почему",
          "now": "ступени 1–3 пройдены, путаница блоков cash flow",
          "status": "done",
          "when": "ступени 1–3 пройдены",
          "requires": []
        },
        {
          "id": "S4",
          "title": "Юнит-экономика и pricing",
          "learn": "LTV/CAC, churn, NRR, payback, когорты; value-based pricing, пакеты, эластичность",
          "source": "learning/reference/pricing-справка.md; Ramanujam, Tacke «Monetizing Innovation»",
          "check": "юнит-экономика своего продукта на 1 странице + одна идея pricing с расчётом эффекта",
          "now": "домен знаю по работе, системно нет",
          "status": "todo",
          "when": "фев",
          "requires": [
            "S3"
          ]
        },
        {
          "id": "S5",
          "title": "Стратегия",
          "learn": "5 сил Портера, цепочка ценности, конкурентное преимущество, ядро стратегии Rumelt, сетевые эффекты платформ",
          "source": "Rumelt «Good Strategy / Bad Strategy»; Stratechery (выборочно)",
          "check": "памятка «стратегия Allegro за 3 года: в чём преимущество и что его угрожает», 1 страница",
          "now": "—",
          "status": "todo",
          "when": "фев–мар",
          "requires": [
            "S4"
          ]
        },
        {
          "id": "S6",
          "title": "Tech и AI-стратегия",
          "learn": "цифровая трансформация, где GenAI создаёт ценность, операционная модель внедрения, оценка эффекта",
          "source": "McKinsey «The economic potential of generative AI»; свой кейс AI-adoption",
          "check": "памятка «где AI окупается у клиента X» + свой кейс за 3 мин вслух",
          "now": "есть свой кейс, не оформлен",
          "status": "todo",
          "when": "мар",
          "requires": [
            "S5"
          ]
        },
        {
          "id": "S7",
          "title": "Live-кейсы",
          "learn": "всё выше под давлением, на английском, с партнёром",
          "source": "PrepLounge, партнёры по кейсам",
          "check": "11+/14 три раза подряд → прямые подачи",
          "now": "live 0",
          "status": "todo",
          "when": "янв → апр",
          "requires": [
            "S2",
            "S6",
            "B3"
          ]
        }
      ]
    }
  ],
  "months": [
    {
      "month": "Декабрь",
      "eng": "E1, E2, E3 → кейс-стади fde-rag",
      "str": "B1, B3 (два резюме), S1 по кейсу в неделю"
    },
    {
      "month": "Январь",
      "eng": "E4, E5, 10 подач",
      "str": "B2, S2, первый live-кейс"
    },
    {
      "month": "Февраль",
      "eng": "E5, E6, интервью",
      "str": "S4, S5"
    },
    {
      "month": "Март",
      "eng": "E7 по вакансиям",
      "str": "S6, live 2 в месяц"
    },
    {
      "month": "Апрель–май",
      "eng": "интервью",
      "str": "S7 → 11+/14 → прямые подачи"
    },
    {
      "month": "Июнь",
      "eng": "—",
      "str": "🚦 Gate 1"
    }
  ],
  "background": [
    "🇵🇱 B1 апрель 2027 → C1",
    "🇬🇧 Речь под давлением: live-кейсы на английском",
    "Живые разговоры: 1 в месяц с января"
  ]
};
