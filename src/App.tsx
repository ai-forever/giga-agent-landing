import { useEffect, useState } from "react";
import { Box, Check, Cloud, Copy, Github, Server } from "lucide-react";
import { DemoChat } from "./components/giga-demo/DemoChat";
import { getTraceThreads } from "./components/giga-demo/utils";

function CopyButton({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = command;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      className={`terminal-copy${copied ? " is-copied" : ""}`}
      onClick={handleCopy}
      aria-label={copied ? "Скопировано" : "Скопировать команду"}
      title={copied ? "Скопировано" : "Скопировать"}
    >
      {copied ? (
        <Check aria-hidden="true" size={15} strokeWidth={2.4} />
      ) : (
        <Copy aria-hidden="true" size={15} strokeWidth={2.2} />
      )}
    </button>
  );
}

const features = [
  ["01", "Исследования с источниками", "Агент планирует поиск, читает материалы, проверяет выводы и собирает отчет с цитатами."],
  ["02", "Выполнение задач через код", "Python, shell и notebook-подход для анализа данных, генерации артефактов и проверки гипотез."],
  ["03", "Внутренние знания", "Аггрегируйте знания команды в коллекции документов, дополняйте запросы коллекциями через RAG"],
  ["04", "Инструменты и MCP", "Подключайте GitHub, браузер, API и собственные сервисы через контролируемый tool calling."],
  ["05", "Проекты и треды", "Контекст задач, файлы, история решений и ветвление диалогов остаются в рабочем пространстве."],
  ["06", "Навыки команды", "Skills превращают повторяемые процессы в инструкции, которые агент применяет стабильно."],
];

const providers = [
  { name: "GigaChat", src: "/assets/ecosystem/gigachat-horizontal.png", className: "gigachat" },
  { name: "DeepSeek", src: "/assets/ecosystem/deepseek.png", className: "deepseek", showName: true },
  { name: "OpenAI", src: "/assets/ecosystem/openai.svg", className: "openai", showName: true },
];

const integratedTools = [
  { name: "Sentry", src: "/assets/ecosystem/sentry.png" },
  { name: "Replicate", src: "/assets/ecosystem/replicate.png", className: "round-logo" },
  { name: "VK", src: "/assets/ecosystem/vk.png" },
  { name: "ВкусВилл", src: "/assets/ecosystem/vkusvill.png", className: "round-logo" },
  { name: "Туту.ру", src: "/assets/ecosystem/tutu.png" },
  { name: "Bitrix24", src: "/assets/ecosystem/bitrix24.png" },
  { name: "GitHub", src: "/assets/ecosystem/github.svg" },
  { name: "DeepWiki", src: "/assets/ecosystem/deepwiki.png" },
  { name: "Context7", src: "/assets/ecosystem/context7.png", className: "round-logo" },
  { name: "Excalidraw", src: "/assets/ecosystem/excalidraw.png", className: "round-logo" },
  { name: "Hugging Face", src: "/assets/ecosystem/huggingface.png" },
  { name: "Tavily Search", src: "/assets/ecosystem/tavily.png" },
];

const channels = [
  { name: "Telegram", src: "/assets/ecosystem/telegram.svg" },
];

const deployItems = [
  ["Self-hosted", "Docker/Compose и контроль над тем, где живут данные, файлы и execution."],
  ["Sandbox limits", "Ограничения CPU/RAM/PIDs, lifecycle и изоляция рабочих запусков."],
  ["ACL", "Пользователи, группы и права доступа к коллекциям, sandbox и провайдерам."],
  ["Approve flow", "Ручное подтверждение действий или автономные режимы для доверенных процессов."],
];

export default function App() {
  const threads = getTraceThreads();

  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(".scroll-reveal");

    if (!("IntersectionObserver" in window)) {
      blocks.forEach((block) => block.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8%" },
    );

    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="GigaAgent">
          <img src="/assets/dark_theme_GigaAgent.svg" alt="GigaAgent" />
        </a>
        <nav className="header-nav" aria-label="Основная навигация">
          <a href="#contact">Запуск</a>
          <a href="#core">Возможности</a>
          <a href="#models">Интеграции</a>
          <a href="#deploy">Безопасность</a>
        </nav>
        <div className="header-actions">
          <a className="header-link docs" href="https://agent.giga.chat/docs">
            Документация
          </a>
          <a className="header-link github" href="https://github.com/ai-forever/giga_agent">
            <img className="github-mark" src="/assets/github-mark.png" alt="" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero section-band">
          <div className="hero-copy">
            <p className="eyebrow">Сделано в GigaChain</p>
            <h1>
              <span className="hero-brand-gradient">GigaAgent</span> - универсальный агент для вашей команды
            </h1>
            <div className="hero-meta">
              <p className="hero-lead">
                Настройте агента сразу для всех работников своей организации. Подойдет для работы с
                документами, аналитики данных, исследований, создания прототипов и личных нужд
              </p>
              <div className="hero-actions" aria-label="Основные действия">
                <a className="button primary" href="https://agent.giga.chat/docs">
                  Документация
                </a>
                <a className="button secondary" href="#contact">
                  Быстрый старт
                </a>
              </div>
            </div>
          </div>

          <div className="demo-glass">
            <div className="demo-glass-header" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <DemoChat threads={threads} />
          </div>
        </section>

        <section className="section-band changelog-band" id="contact">
          <div className="section-heading scroll-reveal">
            <p className="eyebrow">Запуск</p>
            <h2>Выбирайте удобный для вас способ развертывания.</h2>
          </div>
          <div className="launch-panel scroll-reveal">
            <div className="launch-commands" aria-label="Команды запуска">
              <div className="launch-tabs">
                <input id="launch-tab-curl" name="launch-tab" type="radio" defaultChecked />
                <input id="launch-tab-uv" name="launch-tab" type="radio" />
                <input id="launch-tab-compose" name="launch-tab" type="radio" />
                <div className="launch-tab-list" role="tablist" aria-label="Способ запуска">
                  <label htmlFor="launch-tab-curl">curl</label>
                  <label htmlFor="launch-tab-uv">uv</label>
                  <label htmlFor="launch-tab-compose">compose</label>
                </div>
                <div className="launch-tab-panels">
                  <div className="launch-tab-panel panel-curl">
                    <div className="terminal-window">
                      <div className="terminal-bar" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <code>
                        <span className="terminal-prompt">$</span>
                        <span className="terminal-command">curl -fsSL https://agent.giga.chat/install.sh | bash</span>
                        <CopyButton command="curl -fsSL https://agent.giga.chat/install.sh | bash" />
                      </code>
                    </div>
                    <p className="launch-note">
                      По умолчанию скрипт использует uv и делает первичный запуск.
                      <br />
                      Для дальнейших запусков - giga_agent dev
                    </p>
                  </div>
                  <div className="launch-tab-panel panel-uv terminal-window">
                    <div className="terminal-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <code>
                      <span className="terminal-prompt">$</span>
                      <span className="terminal-typing command-add">uv add giga_agent</span>
                      <CopyButton command="uv add giga_agent" />
                    </code>
                    <code>
                      <span className="terminal-prompt">$</span>
                      <span className="terminal-typing command-dev">uv run giga_agent dev</span>
                      <CopyButton command="uv run giga_agent dev" />
                    </code>
                  </div>
                  <div className="launch-tab-panel panel-compose terminal-window">
                    <div className="terminal-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <code>
                      <span className="terminal-prompt">$</span>
                      <span className="terminal-typing command-build">make build</span>
                      <CopyButton command="make build" />
                    </code>
                    <code>
                      <span className="terminal-prompt">$</span>
                      <span className="terminal-typing command-up">make up</span>
                      <CopyButton command="make up" />
                    </code>
                  </div>
                </div>
              </div>
            </div>
            <div className="launch-copy">
              <h3>Готовые платформы</h3>
              <p>
                Запускайте локально через uv или разворачивайте self-hosted сборку через контейнерные
                registry для команды.
              </p>
              <div className="launch-links" aria-label="Варианты запуска и контейнеры">
                <a className="launch-link digitalocean" href="https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main">
                  <Cloud aria-hidden="true" size={16} strokeWidth={2.2} />
                  DigitalOcean
                </a>
                <a className="launch-link cloudru" href="https://console.cloud.ru/spa/container-registry/registries/2fd2e56a-83fc-4637-92f0-a8ede675fe13/docker/docker/repositories/958eae74-1d46-40f9-98c9-0f89e44a2f2a/artifacts?registryName=gigateam&repositoryName=giga_agent&customerId=f111fa1b-949f-4cc6-9fcc-d32192d6d0e2&projectId=cfded91d-fe73-4b84-a247-3f5427e18cea">
                  <Server aria-hidden="true" size={16} strokeWidth={2.2} />
                  Cloud.ru Artifact Registry
                </a>
                <a className="launch-link ghcr" href="https://github.com/ai-forever/giga_agent/pkgs/container/giga_agent">
                  <Github aria-hidden="true" size={16} strokeWidth={2.2} />
                  Github Container Registry
                </a>
                <a className="launch-link dockerhub" href="https://hub.docker.com/r/gigateam/giga_agent">
                  <Box aria-hidden="true" size={16} strokeWidth={2.2} />
                  Docker Hub
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-band" id="core">
          <div className="section-heading scroll-reveal">
            <p className="eyebrow">Возможности</p>
            <h2>Все, что нужно агенту, находится в одном конфигурируемом рабочем пространстве.</h2>
          </div>
          <div className="feature-grid">
            {features.map(([kicker, title, text]) => (
              <article className="feature-card scroll-reveal" key={kicker}>
                <span className="card-kicker">{kicker}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band model-band" id="models">
          <div className="section-heading scroll-reveal">
            <p className="eyebrow">Интеграции</p>
            <h2>Используйте инструменты, которые удобны вам.</h2>
          </div>
          <div className="model-layout">
            <article className="provider-list integration-panel ecosystem-panel scroll-reveal">
              <div className="ecosystem-strip" aria-label="Модельные провайдеры, коннекторы MCP и каналы">
                {providers.map(({ name, src, className, showName }) => (
                  <div className={`provider-logo ${className}`} key={name} aria-label={name} title={name}>
                    <img src={src} alt={name} />
                    {showName && <span>{name}</span>}
                  </div>
                ))}
                {integratedTools.map(({ name, src, className }) => (
                  <div className={`integration-item${className ? ` ${className}` : ""}`} key={name}>
                    <img src={src} alt="" aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
                {channels.map(({ name, src }) => (
                  <div className="integration-item" key={name}>
                    <img src={src} alt="" aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section-band deploy-band" id="deploy">
          <div className="section-heading scroll-reveal">
            <p className="eyebrow">Безопасность</p>
            <h2>Инфраструктурные решения остаются на вашей стороне.</h2>
          </div>
          <div className="deploy-grid">
            {deployItems.map(([title, text]) => (
              <article className="deploy-card scroll-reveal" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-band access-band" id="access">
          <div className="access-cta scroll-reveal">
            <a className="access-button" href="mailto:gigachain@sberbank.ru">
              Получить доступ к закрытому демо
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <img src="/assets/dark_theme_GigaAgent.svg" alt="GigaAgent" />
        <div className="footer-links">
          <div className="footer-meta">
            <span>MIT License</span>
            <span>© 2026 GigaChain</span>
          </div>
        </div>
      </footer>
    </>
  );
}
