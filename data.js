window.ROADMAP = {
  "updated": "2026-11-29",
  "track": [
    {
      "when": "Декабрь 2026",
      "step": "Подготовка",
      "where": "E1–E3: fde-rag как продукт, резюме, кейсы, польский",
      "cond": "сейчас"
    },
    {
      "when": "Декабрь 2026 – апрель 2027",
      "step": "Смена работы №1: AI-инженер в консалтинге",
      "where": "Accenture AI&Data: Full Stack Developer – AI Products (подача 19–20.12, если пройден чек 18.12) или GenAI Engineer",
      "cond": "английский B2+, польский не нужен"
    },
    {
      "when": "Весна 2027",
      "step": "Прямой вход параллельно",
      "where": "Accenture Data & AI Strategy или Technology Strategy",
      "cond": "кейсы 11+/14"
    },
    {
      "when": "Июнь 2027",
      "step": "Польский B2",
      "where": "экзамен 12–13.06, темы по месяцам в ROADMAP-B2",
      "cond": "замеры 28.02 и 04.04: любой модуль <50% → в июне B1; B2 открывает QB и BCG"
    },
    {
      "when": "2028",
      "step": "Смена роли №2: консультант",
      "where": "изнутри Accenture в Data & AI Strategy; или QB, BCG Platinion",
      "cond": "~12 мес стажа (не подтверждено), польский C1 для QB и BCG"
    },
    {
      "when": "Дальше",
      "step": "Своё дело / CEO",
      "where": "—",
      "cond": "цель-мечта"
    }
  ],
  "branches": [
    {
      "title": "Инженерный вход",
      "nodes": [
        {
          "id": "E1",
          "title": "Python-бэкенд",
          "learn": [
            {
              "label": "API",
              "text": "FastAPI, эндпоинты, зависимости, фоновые задачи"
            },
            {
              "label": "Типы",
              "text": "аннотации, <code>TypedDict</code>, <code>Protocol</code>, проверка через mypy"
            },
            {
              "label": "Валидация",
              "text": "модели pydantic на входе и выходе API"
            },
            {
              "label": "Тесты",
              "text": "pytest, фикстуры, параметризация, тесты API"
            },
            {
              "label": "Проект",
              "text": "структура пакета, зависимости и запуск через uv"
            },
            {
              "label": "Async",
              "text": "<code>async</code> / <code>await</code> для параллельных запросов к LLM"
            },
            {
              "label": "Ошибки",
              "text": "свои исключения, повторные попытки при сбоях API"
            }
          ],
          "sources": [
            "<a href=\"https://fastapi.tiangolo.com/tutorial/\" target=\"_blank\" rel=\"noopener\">FastAPI: Tutorial</a>",
            "<a href=\"https://www.fluentpython.com/\" target=\"_blank\" rel=\"noopener\">Fluent Python, 2-е изд.</a>: главы про типы и протоколы",
            "<a href=\"https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html\" target=\"_blank\" rel=\"noopener\">typing: шпаргалка mypy</a>",
            "<a href=\"https://docs.pytest.org/en/stable/getting-started.html\" target=\"_blank\" rel=\"noopener\">pytest: Get Started</a>",
            "<a href=\"https://docs.pydantic.dev/latest/concepts/models/\" target=\"_blank\" rel=\"noopener\">pydantic: Models</a>",
            "<a href=\"https://docs.astral.sh/uv/guides/projects/\" target=\"_blank\" rel=\"noopener\">uv: Working on projects</a>"
          ],
          "check": "fde-rag отдаёт ответы через FastAPI, типы проходят mypy, API покрыт тестами, запуск одной командой <code>uv run</code>.",
          "now": "fde-rag собран как скрипт, API, тестов и типов нет.",
          "status": "part",
          "when": "дек",
          "requires": []
        },
        {
          "id": "E2",
          "title": "LLM-приложения",
          "learn": [
            {
              "label": "Retrieval",
              "text": "эмбеддинги, chunking, метаданные"
            },
            {
              "label": "Поиск",
              "text": "гибридный (BM25 + вектор), reranking"
            },
            {
              "label": "Контекст",
              "text": "что класть в промпт, contextual retrieval"
            },
            {
              "label": "Инструменты",
              "text": "tool use, структурированный вывод"
            },
            {
              "label": "Агенты",
              "text": "агентный цикл, где агент ломается и как его ограничить"
            },
            {
              "label": "MCP",
              "text": "свой MCP-сервер к данным fde-rag"
            },
            {
              "label": "Фреймворки",
              "text": "что дают LangGraph и подобные и когда без них проще"
            }
          ],
          "sources": [
            "<a href=\"https://github.com/chiphuyen/aie-book\" target=\"_blank\" rel=\"noopener\">Chip Huyen, AI Engineering</a>: главы про RAG и агентов",
            "<a href=\"https://www.anthropic.com/engineering/building-effective-agents\" target=\"_blank\" rel=\"noopener\">Anthropic: Building effective agents</a>",
            "<a href=\"https://www.anthropic.com/news/contextual-retrieval\" target=\"_blank\" rel=\"noopener\">Anthropic: Contextual Retrieval</a>",
            "<a href=\"https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview\" target=\"_blank\" rel=\"noopener\">Anthropic: Tool use</a>",
            "<a href=\"https://modelcontextprotocol.io/quickstart/server\" target=\"_blank\" rel=\"noopener\">Model Context Protocol: Quickstart</a>"
          ],
          "check": "кейс-стади fde-rag на 1 страницу: задача → архитектура → что сравнивал → цифры. Плюс MCP-сервер, который отвечает из той же базы.",
          "now": "RAG собран 21.11, QA-агент на работе.",
          "status": "part",
          "when": "дек",
          "requires": [
            "E1"
          ]
        },
        {
          "id": "E3",
          "title": "Evals",
          "learn": [
            {
              "label": "Набор",
              "text": "golden set, разметка, покрытие типов вопросов"
            },
            {
              "label": "Разбор ошибок",
              "text": "error analysis по типам"
            },
            {
              "label": "Автооценка",
              "text": "LLM-as-judge, его смещения, когда нужен человек"
            },
            {
              "label": "Процесс",
              "text": "evals в CI, регрессии при смене модели или промпта"
            }
          ],
          "sources": [
            "<a href=\"https://github.com/chiphuyen/aie-book\" target=\"_blank\" rel=\"noopener\">Chip Huyen, AI Engineering</a>: главы про evaluation",
            "<a href=\"https://hamel.dev/blog/posts/evals/\" target=\"_blank\" rel=\"noopener\">Hamel Husain: Your AI Product Needs Evals</a>",
            "<a href=\"https://academy.claude.com/\" target=\"_blank\" rel=\"noopener\">Anthropic Academy: Introduction to Evals</a>: пройден 23.11"
          ],
          "check": "в кейс-стади есть таблица ошибок по типам и одно решение, которое из неё выросло.",
          "now": "eval на 31 вопрос, hybrid хуже vector.",
          "status": "part",
          "when": "дек",
          "requires": [
            "E2"
          ]
        },
        {
          "id": "E4",
          "title": "SQL и базы",
          "learn": [
            {
              "label": "Основа",
              "text": "JOIN, GROUP BY, HAVING, CTE"
            },
            {
              "label": "Оконные функции",
              "text": "<code>ROW_NUMBER</code>, <code>LAG</code>, накопительные суммы"
            },
            {
              "label": "Postgres",
              "text": "схема, индексы, <code>EXPLAIN</code>, миграции"
            },
            {
              "label": "Векторы",
              "text": "pgvector, когда он вместо отдельной векторной базы"
            },
            {
              "label": "NoSQL",
              "text": "когда документная база лучше реляционной"
            }
          ],
          "sources": [
            "<a href=\"https://sqlbolt.com/\" target=\"_blank\" rel=\"noopener\">SQLBolt</a>: основа, интерактивные задачи",
            "<a href=\"https://mode.com/sql-tutorial/\" target=\"_blank\" rel=\"noopener\">Mode SQL Tutorial</a>: оконные функции",
            "<a href=\"https://use-the-index-luke.com/\" target=\"_blank\" rel=\"noopener\">Use The Index, Luke</a>: индексы и планы запросов",
            "<a href=\"https://github.com/pgvector/pgvector\" target=\"_blank\" rel=\"noopener\">pgvector</a>"
          ],
          "check": "fde-rag хранит чанки в Postgres + pgvector, а не в файле, и ты можешь объяснить план одного запроса.",
          "now": "не знаю, нужен замер.",
          "status": "todo",
          "when": "янв",
          "requires": [
            "E1"
          ]
        },
        {
          "id": "E5",
          "title": "Full-stack демо",
          "learn": [
            {
              "label": "Фронт к LLM",
              "text": "стриминг ответа, цитаты источников, состояния загрузки и ошибки"
            },
            {
              "label": "Связка",
              "text": "Next.js ↔ FastAPI, типы из OpenAPI"
            },
            {
              "label": "Продукт",
              "text": "кто пользователь, какую задачу решает, что меряем"
            }
          ],
          "sources": [
            "<a href=\"https://nextjs.org/docs\" target=\"_blank\" rel=\"noopener\">Next.js: Docs</a>",
            "<a href=\"https://ai-sdk.dev/docs/introduction\" target=\"_blank\" rel=\"noopener\">Vercel AI SDK</a>",
            "<a href=\"https://fastapi.tiangolo.com/advanced/generate-clients/\" target=\"_blank\" rel=\"noopener\">FastAPI: Generate Clients</a>"
          ],
          "check": "у fde-rag есть веб-интерфейс на Next.js, его можно показать по ссылке за 2 минуты.",
          "now": "фронт твоя сильная сторона, связки с Python-бэкендом нет.",
          "status": "todo",
          "when": "янв",
          "requires": [
            "E4"
          ]
        },
        {
          "id": "E6",
          "title": "Деплой",
          "learn": [
            {
              "label": "Контейнеры",
              "text": "Dockerfile, образ, docker compose"
            },
            {
              "label": "Облако",
              "text": "Azure (его чаще просят Accenture и QuantumBlack), базовые сервисы и Azure OpenAI"
            },
            {
              "label": "CI/CD",
              "text": "GitHub Actions, тесты и evals на каждый push"
            },
            {
              "label": "Наблюдаемость",
              "text": "логи, трейсы, стоимость запросов к LLM"
            }
          ],
          "sources": [
            "<a href=\"https://docs.docker.com/get-started/\" target=\"_blank\" rel=\"noopener\">Docker: Get started</a>",
            "<a href=\"https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: Azure Fundamentals</a>",
            "<a href=\"https://docs.github.com/en/actions/writing-workflows/quickstart\" target=\"_blank\" rel=\"noopener\">GitHub Actions: Quickstart</a>"
          ],
          "check": "fde-rag в контейнере, работает в облаке по ссылке, eval прогоняется в CI.",
          "now": "не начато.",
          "status": "todo",
          "when": "фев",
          "requires": [
            "E5"
          ]
        },
        {
          "id": "E7",
          "title": "Техинтервью",
          "learn": [
            {
              "label": "Код",
              "text": "задачи easy/medium на Python (массивы, хеш-таблицы, два указателя, деревья)"
            },
            {
              "label": "System design LLM-приложения",
              "text": "данные → retrieval → модель → evals → стоимость и латентность"
            },
            {
              "label": "Tech lead",
              "text": "архитектурное решение и его цена, оценка сроков, как ведёшь команду клиента"
            },
            {
              "label": "Вслух",
              "text": "рассуждать на английском, пока пишешь"
            }
          ],
          "sources": [
            "<a href=\"https://neetcode.io/practice\" target=\"_blank\" rel=\"noopener\">NeetCode 150</a>: 40 задач выборочно",
            "<a href=\"https://github.com/chiphuyen/aie-book\" target=\"_blank\" rel=\"noopener\">Chip Huyen, AI Engineering</a>: глава про архитектуру AI-приложения",
            "<a href=\"https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews\" target=\"_blank\" rel=\"noopener\">ByteByteGo: System Design Interview</a>: фреймворк ответа"
          ],
          "check": "2 mock-интервью вслух на английском: задача за 30 мин, дизайн за 45 мин.",
          "now": "не начато.",
          "status": "todo",
          "when": "янв–мар",
          "requires": [
            "E3",
            "E5",
            "B3"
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
          "learn": [
            {
              "label": "MECE",
              "text": "разбивать без пересечений и пропусков"
            },
            {
              "label": "Дерево проблемы",
              "text": "от вопроса к конкретным анализам"
            },
            {
              "label": "Гипотеза сверху",
              "text": "начать с ответа и проверять его"
            },
            {
              "label": "Приоритет",
              "text": "80/20, какие ветки считать первыми"
            },
            {
              "label": "So what",
              "text": "каждый анализ заканчивать выводом"
            }
          ],
          "sources": [
            "<a href=\"https://www.goodreads.com/search?q=Bulletproof+Problem+Solving\" target=\"_blank\" rel=\"noopener\">Conn, McLean, Bulletproof Problem Solving</a>: главы 1–4",
            "<a href=\"https://www.goodreads.com/search?q=Minto+Pyramid+Principle\" target=\"_blank\" rel=\"noopener\">Минто, Принцип пирамиды</a>: часть 1"
          ],
          "check": "дерево на незнакомую проблему: ветки не пересекаются, гипотеза сверху, первые 3 анализа названы.",
          "now": "на кейсах «15 чисел в голове не держатся» (кейс №5).",
          "status": "part",
          "when": "дек",
          "requires": []
        },
        {
          "id": "B2",
          "title": "Письмо и слайды",
          "learn": [
            {
              "label": "Пирамида",
              "text": "вывод сверху, доводы под ним"
            },
            {
              "label": "Вступление",
              "text": "SCQ (ситуация, осложнение, вопрос)"
            },
            {
              "label": "Слайд",
              "text": "action title, одно сообщение на слайд"
            },
            {
              "label": "Графики",
              "text": "какой тип под какое сравнение"
            }
          ],
          "sources": [
            "<a href=\"https://www.goodreads.com/search?q=Minto+Pyramid+Principle\" target=\"_blank\" rel=\"noopener\">Минто, Принцип пирамиды</a>: читается утром",
            "<a href=\"https://www.goodreads.com/search?q=Zelazny+Say+It+With+Charts\" target=\"_blank\" rel=\"noopener\">Zelazny, Say It With Charts</a>"
          ],
          "check": "5 слайдов по кейсу, человек не в контексте за минуту пересказывает вывод.",
          "now": "Минто читается, памяток мало.",
          "status": "part",
          "when": "дек–янв",
          "requires": [
            "B1"
          ]
        },
        {
          "id": "B3",
          "title": "Fit",
          "learn": [
            {
              "label": "STAR",
              "text": "ситуация, задача, действие, результат с цифрой"
            },
            {
              "label": "Интервью о личном опыте",
              "text": "формат McKinsey PEI (лидерство, влияние, достижение)"
            },
            {
              "label": "Резюме",
              "text": "консалтинговый формат, глагол + результат в цифре"
            }
          ],
          "sources": [
            "<a href=\"https://www.mckinsey.com/careers/interviewing\" target=\"_blank\" rel=\"noopener\">McKinsey: Interviewing</a>",
            "Свои STAR-заготовки"
          ],
          "check": "7 историй по 2–3 мин вслух на английском, два резюме готовы.",
          "now": "STAR 0 из 7. Английский давно без разговорной практики: первые 3 истории на запись 11.12, проверка 18.12.",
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
          "learn": [
            {
              "label": "Типы кейсов",
              "text": "прибыльность, выход на рынок, рост, pricing, M&amp;A, операции"
            },
            {
              "label": "Кастомизация",
              "text": "каркас под конкретный кейс, а не шаблон"
            },
            {
              "label": "Ведение кейса",
              "text": "уточняющие вопросы, синтез в конце"
            }
          ],
          "sources": [
            "<a href=\"https://www.goodreads.com/search?q=Cosentino+Case+in+Point\" target=\"_blank\" rel=\"noopener\">Cosentino, Case in Point</a>",
            "<a href=\"https://www.caseinterview.com/\" target=\"_blank\" rel=\"noopener\">Victor Cheng: Case Interview</a>",
            "Своя шпаргалка по кейсам"
          ],
          "check": "каркас под незнакомый кейс за 2 мин, интервьюер не слышит шаблон.",
          "now": "9 кейсов, счёт 6–8/14.",
          "status": "part",
          "when": "дек–янв",
          "requires": [
            "B1"
          ]
        },
        {
          "id": "S2",
          "title": "Счёт",
          "learn": [
            {
              "label": "Market sizing",
              "text": "сверху вниз и снизу вверх, проверка здравым смыслом"
            },
            {
              "label": "Счёт в уме",
              "text": "нули, проценты, деление"
            },
            {
              "label": "Графики",
              "text": "быстро найти главное на слайде с данными"
            }
          ],
          "sources": [
            "<a href=\"https://www.goodreads.com/search?q=Cosentino+Case+in+Point\" target=\"_blank\" rel=\"noopener\">Cosentino, Case in Point</a>: главы про sizing",
            "<a href=\"https://www.rocketblocks.me/\" target=\"_blank\" rel=\"noopener\">RocketBlocks</a>: тренажёры счёта и графиков",
            "<a href=\"https://www.preplounge.com/\" target=\"_blank\" rel=\"noopener\">PrepLounge</a>: тренажёр счёта в уме"
          ],
          "check": "10 вычислений подряд без ошибки в нулях; sizing за 5 мин с проверкой здравым смыслом.",
          "now": "ошибки в нулях на A/B 25.10.",
          "status": "todo",
          "when": "янв",
          "requires": [
            "S1"
          ]
        },
        {
          "id": "S3",
          "title": "Финансы",
          "learn": [
            {
              "label": "Пройдено",
              "text": "три отчёта, модель Allegro, DCF, карта связей"
            },
            {
              "label": "Дальше",
              "text": "мультипликаторы (EV/EBITDA, P/E) и когда им верить"
            },
            {
              "label": "Дальше",
              "text": "логика M&amp;A: синергии, премия, кто платит"
            }
          ],
          "sources": [
            "Свои справки в <code>learning/reference/</code>",
            "<a href=\"https://www.goodreads.com/search?q=Damodaran+Little+Book+of+Valuation\" target=\"_blank\" rel=\"noopener\">Damodaran, The Little Book of Valuation</a>",
            "<a href=\"https://pages.stern.nyu.edu/~adamodar/New_Home_Page/webcastvalonline.htm\" target=\"_blank\" rel=\"noopener\">Damodaran: лекции по оценке</a>"
          ],
          "check": "DCF и мультипликаторы дали разные числа, и я говорю, какому верю и почему.",
          "now": "ступени 1–3 пройдены, путаница блоков cash flow.",
          "status": "done",
          "when": "ступени 1–3 пройдены",
          "requires": []
        },
        {
          "id": "S4",
          "title": "Юнит-экономика и pricing",
          "learn": [
            {
              "label": "Метрики подписки",
              "text": "LTV, CAC, churn, NRR, payback"
            },
            {
              "label": "Когорты",
              "text": "как читать удержание"
            },
            {
              "label": "Pricing",
              "text": "value-based, пакеты, эластичность"
            }
          ],
          "sources": [
            "Своя справка <code>learning/reference/pricing-справка.md</code>",
            "<a href=\"https://www.goodreads.com/search?q=Monetizing+Innovation\" target=\"_blank\" rel=\"noopener\">Ramanujam, Tacke, Monetizing Innovation</a>",
            "<a href=\"https://a16z.com/16-startup-metrics/\" target=\"_blank\" rel=\"noopener\">a16z: 16 Startup Metrics</a>"
          ],
          "check": "юнит-экономика своего продукта на 1 странице + одна идея pricing с расчётом эффекта.",
          "now": "домен знаю по работе, системно нет.",
          "status": "todo",
          "when": "фев",
          "requires": [
            "S3"
          ]
        },
        {
          "id": "S5",
          "title": "Стратегия",
          "learn": [
            {
              "label": "Отрасль",
              "text": "5 сил Портера"
            },
            {
              "label": "Компания",
              "text": "цепочка ценности, источник конкурентного преимущества"
            },
            {
              "label": "Хорошая стратегия",
              "text": "ядро по Rumelt (диагноз, политика, действия)"
            },
            {
              "label": "Платформы",
              "text": "сетевые эффекты, агрегаторы"
            }
          ],
          "sources": [
            "<a href=\"https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy\" target=\"_blank\" rel=\"noopener\">Porter: The Five Competitive Forces That Shape Strategy (HBR)</a>",
            "<a href=\"https://www.goodreads.com/search?q=Rumelt+Good+Strategy+Bad+Strategy\" target=\"_blank\" rel=\"noopener\">Rumelt, Good Strategy / Bad Strategy</a>",
            "<a href=\"https://stratechery.com/2015/aggregation-theory/\" target=\"_blank\" rel=\"noopener\">Stratechery: Aggregation Theory</a>"
          ],
          "check": "памятка на 1 страницу «стратегия Allegro на 3 года: в чём преимущество и что ему угрожает».",
          "now": "не начато.",
          "status": "todo",
          "when": "фев–мар",
          "requires": [
            "S4"
          ]
        },
        {
          "id": "S6",
          "title": "Tech и AI-стратегия",
          "learn": [
            {
              "label": "Трансформация",
              "text": "цифровая трансформация и операционная модель"
            },
            {
              "label": "GenAI",
              "text": "где создаёт ценность, как считать эффект"
            },
            {
              "label": "Внедрение",
              "text": "почему пилоты не доходят до продакшна"
            }
          ],
          "sources": [
            "<a href=\"https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier\" target=\"_blank\" rel=\"noopener\">McKinsey: The economic potential of generative AI</a>",
            "<a href=\"https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai\" target=\"_blank\" rel=\"noopener\">McKinsey: The state of AI</a>",
            "Свой кейс AI-adoption на работе"
          ],
          "check": "памятка «где AI окупается у клиента X» + свой кейс за 3 мин вслух.",
          "now": "свой кейс есть, не оформлен.",
          "status": "todo",
          "when": "мар",
          "requires": [
            "S5"
          ]
        },
        {
          "id": "S7",
          "title": "Live-кейсы",
          "learn": [
            {
              "label": "Под давлением",
              "text": "всё выше вслух, с таймером"
            },
            {
              "label": "На английском",
              "text": "с партнёром, а не одному"
            },
            {
              "label": "Разбор",
              "text": "после каждого кейса 3 строки, где потерял баллы"
            }
          ],
          "sources": [
            "<a href=\"https://www.preplounge.com/\" target=\"_blank\" rel=\"noopener\">PrepLounge</a>: партнёры и банк кейсов",
            "Своя шпаргалка по кейсам"
          ],
          "check": "11+/14 три раза подряд → прямые подачи.",
          "now": "live 0.",
          "status": "todo",
          "when": "янв → апр",
          "requires": [
            "S2",
            "S6",
            "B3"
          ]
        }
      ]
    },
    {
      "title": "Польский B2",
      "nodes": [
        {
          "id": "P1",
          "title": "Дыры B1: формы и согласование",
          "learn": [
            {
              "label": "Настоящее время",
              "text": "все группы, -ić/-yć (proszą), -ować (kupują), -ać (zastanawiają), nieregularne wieźć, piec, biec, móc"
            },
            {
              "label": "Мн. ч.",
              "text": "męskoosobowe и niemęskoosobowe, прилагательное на -e (gry komputerowe)"
            },
            {
              "label": "Числительные",
              "text": "dwaj, czterej, ośmiu, dwustu, kilku"
            },
            {
              "label": "Pisanie",
              "text": "официальное письмо, Szanowna Pani…, Z poważaniem"
            },
            {
              "label": "Mówienie",
              "text": "мнение с обоснованием, 2 минуты на запись"
            }
          ],
          "sources": [
            "Gramatyka z kulturą. Przez osoby: спряжение",
            "Gramatyka z kulturą. Przez przypadki: мн. ч. и числительные",
            "Карточки ошибок 29.11 в Lesson Log"
          ],
          "check": "задание IV (настоящее/будущее) из аркуша B1 ≥8/10, в эссе ни одной ошибки -y/-e во мн. ч.",
          "now": "29.11 gramatyka ≈69%, задание IV 3/10, мн. ч. на -e 5 ошибок в эссе.",
          "status": "part",
          "when": "дек",
          "requires": []
        },
        {
          "id": "P2",
          "title": "Связность и трансформации",
          "learn": [
            {
              "label": "Союзы B2",
              "text": "natomiast, zaś, toteż, mimo że, zanim, im… tym"
            },
            {
              "label": "Трансформации",
              "text": "zamiana zdań pojedynczych ↔ złożonych, тот же смысл другой конструкцией"
            },
            {
              "label": "Косвенная речь",
              "text": "powiedziała, żebym poszedł"
            },
            {
              "label": "Pisanie",
              "text": "rozprawka, аргументы за и против со связками, 260 слов"
            },
            {
              "label": "Mówienie",
              "text": "пересказ статьи и комментарий"
            }
          ],
          "sources": [
            "<a href=\"https://api.sejm.gov.pl/eli/acts/DU/2016/405/text.pdf\" target=\"_blank\" rel=\"noopener\">Стандарты экзамена B2, Dz.U. 2016 poz. 405</a>: раздел F, składnia",
            "Dyskusja z kulturą: аргументация"
          ],
          "check": "трансформации (задание VI) ≥4/5, rozprawka 260 слов за 60 минут.",
          "now": "задание VI 2/5 на 27.09 и 29.11, самый длинный текст ≈145 слов.",
          "status": "todo",
          "when": "янв",
          "requires": [
            "P1"
          ]
        },
        {
          "id": "P3",
          "title": "Условные и деловое письмо",
          "learn": [
            {
              "label": "Условные",
              "text": "jeśli (реальное), jeślibym (возможное), gdybym… -łbym (нереальное, в прошлом)"
            },
            {
              "label": "Вид глагола",
              "text": "несов. для повторов (spędzalibyśmy), сов. для одного раза"
            },
            {
              "label": "Pisanie",
              "text": "list motywacyjny и CV, они же пойдут в польские подачи"
            },
            {
              "label": "Mówienie",
              "text": "доклад 3 минуты и ответы на вопросы"
            }
          ],
          "sources": [
            "Gramatyka z kulturą. Przez osoby: tryby и aspekt",
            "<a href=\"https://certyfikatpolski.pl/o-egzaminie/testy-egzaminacyjne-z-poprzednich-lat/\" target=\"_blank\" rel=\"noopener\">Аркуши B2 прошлых лет</a>: модуль gramatyka"
          ],
          "check": "замер 28.02, грамматика из реального аркуша B2 ≥50%.",
          "now": "tryb przypuszczający 7/10 на B1, условные B2 не начаты.",
          "status": "todo",
          "when": "фев",
          "requires": [
            "P2"
          ]
        },
        {
          "id": "P4",
          "title": "Причастия и страдательный залог",
          "learn": [
            {
              "label": "Причастия",
              "text": "czytający, zmęczony, zrobiony, сначала узнавать в тексте, потом строить"
            },
            {
              "label": "Страдательный залог",
              "text": "jest myty, został zbudowany przez…"
            },
            {
              "label": "Безличные формы",
              "text": "czyta się, zrobiono, otwarto"
            },
            {
              "label": "Pisanie",
              "text": "sprawozdanie и recenzja"
            },
            {
              "label": "Mówienie",
              "text": "дискуссия, аргумент и контраргумент в официальном регистре"
            }
          ],
          "sources": [
            "<a href=\"https://api.sejm.gov.pl/eli/acts/DU/2016/405/text.pdf\" target=\"_blank\" rel=\"noopener\">Стандарты экзамена B2, Dz.U. 2016 poz. 405</a>: раздел F, fleksja",
            "Тексты B2 из czytania реальных аркушей: выписывать причастия"
          ],
          "check": "в czytaniu аркуша B2 понятны все причастия, в своём тексте 3 правильные страдательные конструкции.",
          "now": "не начато.",
          "status": "todo",
          "when": "мар",
          "requires": [
            "P3"
          ]
        },
        {
          "id": "P5",
          "title": "Деепричастия, словообразование, пробный B2",
          "learn": [
            {
              "label": "Деепричастия",
              "text": "pisząc, słuchając; узнавать zjadłszy, wysłuchawszy"
            },
            {
              "label": "Синонимия конструкций",
              "text": "z powodu / na skutek / wskutek, w razie / w przypadku"
            },
            {
              "label": "Словообразование",
              "text": "pisanie, lekarz, pływalnia, miesięczny"
            },
            {
              "label": "Pisanie",
              "text": "podanie и charakterystyka"
            },
            {
              "label": "Mówienie",
              "text": "пересказ книги или фильма"
            }
          ],
          "sources": [
            "<a href=\"https://api.sejm.gov.pl/eli/acts/DU/2016/405/text.pdf\" target=\"_blank\" rel=\"noopener\">Стандарты экзамена B2, Dz.U. 2016 poz. 405</a>",
            "<a href=\"https://certyfikatpolski.pl/o-egzaminie/testy-egzaminacyjne-z-poprzednich-lat/\" target=\"_blank\" rel=\"noopener\">Аркуши B2 прошлых лет</a>"
          ],
          "check": "пробный экзамен 04.04, все модули ≥50%. Ниже → в июне B1. Регистрация ~12.04.",
          "now": "не начато.",
          "status": "todo",
          "when": "апр",
          "requires": [
            "P4"
          ]
        },
        {
          "id": "P6",
          "title": "Аркуши и экзамен",
          "learn": [
            {
              "label": "Аркуши",
              "text": "реальный B2 каждые выходные, целиком, по таймеру"
            },
            {
              "label": "Ошибки",
              "text": "только темы, на которых теряются баллы"
            },
            {
              "label": "Mówienie",
              "text": "2 записи в неделю и живой собеседник"
            },
            {
              "label": "Объём",
              "text": "pisanie ≈300 слов за 90 минут"
            }
          ],
          "sources": [
            "<a href=\"https://certyfikatpolski.pl/o-egzaminie/testy-egzaminacyjne-z-poprzednich-lat/\" target=\"_blank\" rel=\"noopener\">Аркуши B2 прошлых лет</a>"
          ],
          "check": "экзамен 12–13.06, ≥60% в каждом модуле и в устной части.",
          "now": "7 аркушей B2 скачаны, расписаны по датам.",
          "status": "todo",
          "when": "май–июнь",
          "requires": [
            "P5"
          ]
        }
      ]
    }
  ],
  "months": [
    {
      "month": "Декабрь",
      "eng": "E1, E2 → чек 18.12 → подача в Accenture; E3",
      "str": "B1, B3 (два резюме, STAR на английском), S1 по кейсу в неделю"
    },
    {
      "month": "Январь",
      "eng": "E4, E5, E7, 10 подач",
      "str": "B2, S2, первый live-кейс"
    },
    {
      "month": "Февраль",
      "eng": "E6, E7, интервью",
      "str": "S4, S5; 🇵🇱 замер gramatyki B2 28.02"
    },
    {
      "month": "Март",
      "eng": "E7, интервью",
      "str": "S6, live 2 в месяц"
    },
    {
      "month": "Апрель–май",
      "eng": "интервью",
      "str": "S7 → 11+/14 → прямые подачи; 🇵🇱 пробный B2 04.04, регистрация ~12.04"
    },
    {
      "month": "Июнь",
      "eng": "—",
      "str": "🇵🇱 экзамен B2 12–13.06; 🚦 Gate 1"
    }
  ],
  "background": [
    "🇵🇱 после B2: деловой польский → C1",
    "🇬🇧 Речь под давлением: live-кейсы на английском",
    "Живые разговоры: 1 в месяц с января"
  ]
};
