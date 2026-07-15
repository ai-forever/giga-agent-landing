import {
  Blocks,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Files,
  Folder,
  FolderOpen,
  Github,
  Globe,
  Image,
  MessageCircle,
  Mic,
  Paperclip,
  PenTool,
  Plus,
  ScanSearch,
  Search,
  Send,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const modules = [
  { id: "sandbox", title: "Песочница (REPL)", description: "Выполнение Python и shell-команд в изолированной среде", icon: Terminal },
  { id: "images", title: "Анализ изображений", description: "Распознавание и описание содержимого изображений", icon: Image },
  { id: "files", title: "Файловые операции", description: "Чтение, запись и редактирование файлов", icon: Folder },
  { id: "scraper", title: "Веб-скрапер", description: "Извлечение данных с веб-страниц по URL", icon: Globe },
  { id: "search", title: "Поиск", description: "Поиск информации в интернете", icon: Search },
  { id: "rag", title: "Документы (RAG)", description: "Поиск и извлечение информации из загруженных документов", icon: Files },
  { id: "vk", title: "VK", description: "Работа с API ВКонтакте", icon: MessageCircle },
  { id: "research", title: "Deep Research", description: "Глубокое исследование: план → поиск → чтение → синтез отчёта", icon: BookOpen },
  { id: "scheduled", title: "Отложенные задачи", description: "Планирование отложенных и периодических фоновых задач", icon: Clock },
  { id: "creative", title: "Креатив-агенты", description: "Lean Canvas, генерация мемов, подкастов и исследований", icon: Sparkles },
] as const;

const documents = ["База знаний продукта", "Регламенты поддержки", "Отчёты по продажам"];

const skills = [
  { title: "Анализ клиентских отзывов", description: "Выделяет темы, проблемы и тональность обратной связи" },
  { title: "Подготовка презентаций", description: "Собирает структуру и тезисы для бизнес-презентации" },
  { title: "Проверка договоров", description: "Находит риски, расхождения и важные условия документа" },
];

const connectors = [
  { id: "vk", title: "VK", icon: MessageCircle },
  { id: "github", title: "GitHub", icon: Github },
  { id: "excalidraw", title: "Excalidraw", icon: PenTool },
] as const;

type AddSubmenu = "documents" | "skills" | "connectors" | "modules" | null;

interface InputAreaProps {
  message: string;
  onMessageChange: (message: string) => void;
  showDeepResearch: boolean;
}

export function InputArea({ message, onMessageChange, showDeepResearch }: InputAreaProps) {
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const addMenuRef = useRef<HTMLDivElement>(null);
  const [autoApprove, setAutoApprove] = useState(true);
  const [skill, setSkill] = useState("Глубокое исследование");
  const [model, setModel] = useState("GigaChat");
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<AddSubmenu>(null);
  const [enabledModules, setEnabledModules] = useState<Record<string, boolean>>({
    sandbox: true,
    images: true,
    files: true,
    scraper: true,
    search: true,
    rag: false,
    vk: true,
    research: true,
    scheduled: false,
    creative: false,
  });
  const [enabledConnectors, setEnabledConnectors] = useState<Record<string, boolean>>({
    vk: true,
    github: false,
    excalidraw: false,
  });
  const [modelsOpen, setModelsOpen] = useState(false);
  const [tokenTooltipOpen, setTokenTooltipOpen] = useState(false);

  const closePopovers = () => {
    setToolsOpen(false);
    setActiveSubmenu(null);
    setModelsOpen(false);
  };

  const toggleTools = () => {
    setModelsOpen(false);
    setToolsOpen((value) => !value);
    setActiveSubmenu(null);
  };

  const toggleModels = () => {
    setToolsOpen(false);
    setModelsOpen((value) => !value);
  };

  useEffect(() => {
    if (!toolsOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;
      if (addButtonRef.current?.contains(target) || addMenuRef.current?.contains(target)) return;
      setToolsOpen(false);
      setActiveSubmenu(null);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [toolsOpen]);

  return (
    <div className="ga-input-shell">
      <div
        className="ga-input-area"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closePopovers();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") closePopovers();
        }}
      >
        <input className="ga-file-input" type="file" multiple aria-hidden="true" tabIndex={-1} />
        <div className="ga-input-topline">
          <textarea
            className="ga-textarea"
            placeholder="Введите вашу задачу..."
            rows={1}
            value={message}
            onChange={(event) => onMessageChange(event.target.value)}
          />
          <button
            className={`ga-auto-approve${autoApprove ? " is-on" : ""}`}
            type="button"
            aria-pressed={autoApprove}
            onClick={() => setAutoApprove((value) => !value)}
            data-onboarding="autonomy-switch"
          >
            <span>Автономность</span>
            <span className="ga-switch" aria-hidden="true" />
          </button>
        </div>
        <div className="ga-input-controls">
          <button
            ref={addButtonRef}
            className="ga-icon-button"
            type="button"
            aria-label="Добавить"
            aria-expanded={toolsOpen}
            onClick={toggleTools}
          >
            <Plus size={24} />
          </button>
          {toolsOpen && (
            <div ref={addMenuRef} className="skill-popover ga-add-menu open" role="menu" aria-label="Добавить">
              <button type="button" role="menuitem" onClick={closePopovers}>
                <Paperclip size={16} />
                Прикрепить файл
              </button>
              <button
                className={activeSubmenu === "documents" ? "is-active" : ""}
                type="button"
                role="menuitem"
                aria-expanded={activeSubmenu === "documents"}
                onClick={() => setActiveSubmenu("documents")}
                onMouseEnter={() => setActiveSubmenu("documents")}
              >
                <Files size={16} />
                Документы
                <ChevronRight className="ga-menu-chevron" size={15} />
              </button>
              <button
                className={activeSubmenu === "skills" ? "is-active" : ""}
                type="button"
                role="menuitem"
                aria-expanded={activeSubmenu === "skills"}
                onClick={() => setActiveSubmenu("skills")}
                onMouseEnter={() => setActiveSubmenu("skills")}
              >
                <Sparkles size={16} />
                Скиллы
                <ChevronRight className="ga-menu-chevron" size={15} />
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setSkill("Исследование");
                  closePopovers();
                }}
              >
                <ScanSearch size={16} />
                Исследование
                {skill === "Исследование" || skill === "Глубокое исследование" ? (
                  <Check size={15} className="popover-check" />
                ) : null}
              </button>
              <button
                className={activeSubmenu === "connectors" ? "is-active" : ""}
                type="button"
                role="menuitem"
                aria-expanded={activeSubmenu === "connectors"}
                onClick={() => setActiveSubmenu("connectors")}
                onMouseEnter={() => setActiveSubmenu("connectors")}
              >
                <Blocks size={16} />
                Коннекторы
                <ChevronRight className="ga-menu-chevron" size={15} />
              </button>
              <button
                className={activeSubmenu === "modules" ? "is-active" : ""}
                type="button"
                role="menuitem"
                aria-expanded={activeSubmenu === "modules"}
                onClick={() => setActiveSubmenu("modules")}
                onMouseEnter={() => setActiveSubmenu("modules")}
              >
                <Wrench size={16} />
                Модули
                <ChevronRight className="ga-menu-chevron" size={15} />
              </button>
              {activeSubmenu === "documents" && (
                <div className="ga-add-submenu ga-documents-submenu" role="menu" aria-label="Документы">
                  {documents.map((document) => (
                    <button type="button" role="menuitem" key={document} onClick={closePopovers}>
                      {document}
                    </button>
                  ))}
                </div>
              )}
              {activeSubmenu === "skills" && (
                <div className="ga-add-submenu ga-skills-submenu" role="menu" aria-label="Скиллы">
                  {skills.map(({ title, description }) => (
                    <button
                      className="ga-skill-row"
                      type="button"
                      role="menuitem"
                      key={title}
                      onClick={() => {
                        setSkill(title);
                        closePopovers();
                      }}
                    >
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </button>
                  ))}
                </div>
              )}
              {activeSubmenu === "connectors" && (
                <div className="ga-add-submenu ga-connectors-submenu" role="menu" aria-label="Коннекторы">
                  <div className="ga-submenu-heading">
                    <Blocks size={16} />
                    <strong>Управление коннекторами</strong>
                  </div>
                  {connectors.map(({ id, title, icon: Icon }) => {
                    const enabled = enabledConnectors[id];
                    return (
                      <button
                        className={`ga-connector-row${enabled ? " is-on" : ""}`}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={enabled}
                        key={id}
                        onClick={() =>
                          setEnabledConnectors((current) => ({ ...current, [id]: !current[id] }))
                        }
                      >
                        <Icon size={18} />
                        <span>{title}</span>
                        <span className="ga-module-switch" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
              {activeSubmenu === "modules" && (
                <div className="ga-add-submenu ga-modules-popover" role="menu" aria-label="Модули">
                  {modules.map(({ id, title, description, icon: Icon }) => {
                    const enabled = enabledModules[id];
                    return (
                      <button
                        className={`ga-module-row${enabled ? " is-on" : ""}`}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={enabled}
                        key={id}
                        onClick={() =>
                          setEnabledModules((current) => ({ ...current, [id]: !current[id] }))
                        }
                      >
                        <Icon className="ga-module-icon" size={21} />
                        <span className="ga-module-copy">
                          <strong>{title}</strong>
                          <small>{description}</small>
                        </span>
                        <span className="ga-module-switch" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          <button className="ga-project-context" type="button" aria-label="Текущий проект workspace">
            <FolderOpen size={15} />
            <span>workspace</span>
          </button>
          <span className="ga-input-spacer" />
          <button
            className={`ga-token-meter${tokenTooltipOpen ? " is-open" : ""}`}
            type="button"
            aria-label="Использовано 31 тысяча из 131 тысячи токенов"
            aria-describedby="token-usage-tooltip"
            onMouseEnter={() => setTokenTooltipOpen(true)}
            onMouseLeave={() => setTokenTooltipOpen(false)}
            onPointerEnter={() => setTokenTooltipOpen(true)}
            onPointerLeave={() => setTokenTooltipOpen(false)}
            onFocus={() => setTokenTooltipOpen(true)}
            onBlur={() => setTokenTooltipOpen(false)}
            onClick={() => setTokenTooltipOpen(true)}
          >
            <span className="ga-token-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle className="ga-token-ring-track" cx="12" cy="12" r="9" />
                <circle
                  className="ga-token-ring-value"
                  cx="12"
                  cy="12"
                  r="9"
                  pathLength="100"
                  transform="rotate(-90 12 12)"
                />
              </svg>
            </span>
            <span className="token-tooltip" id="token-usage-tooltip" role="tooltip">
              23,7% — 31К из 131К токенов
            </span>
          </button>
          {showDeepResearch && (
            <button className="ga-skill-pill" type="button" aria-expanded={toolsOpen} onClick={toggleTools}>
              <ScanSearch size={15} />
              <span>{skill}</span>
            </button>
          )}
          <button
            className="ga-model-pill"
            type="button"
            aria-expanded={modelsOpen}
            onClick={toggleModels}
          >
            <span>{model}</span>
            <ChevronDown size={16} />
          </button>
          {modelsOpen && (
            <div className="model-popover open" aria-hidden={!modelsOpen}>
              {["GigaChat", "DeepSeek", "GPT"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setModel(item);
                    closePopovers();
                  }}
                >
                  {item}
                  {model === item && <Check size={14} className="popover-check" />}
                </button>
              ))}
            </div>
          )}
          <button className="ga-icon-button" type="button" aria-label={message.trim() ? "Отправить" : "Голосовой ввод"}>
            {message.trim() ? <Send size={22} /> : <Mic size={24} />}
          </button>
        </div>
      </div>
    </div>
  );
}
