import { ChevronDown, Files, FileSpreadsheet, Folder, FolderPlus, MoreHorizontal, User } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { AgentRun } from "./AgentRun";
import { InputArea } from "./InputArea";
import type { TraceDemo, TraceMessage, TraceThreadSummary } from "./types";

interface DemoChatProps {
  threads: TraceThreadSummary[];
}

export function DemoChat({ threads }: DemoChatProps) {
  const [playbackKey, setPlaybackKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [showFollowUps, setShowFollowUps] = useState(false);
  const [visibleTurnCount, setVisibleTurnCount] = useState(Number.MAX_SAFE_INTEGER);
  const visibleThreads = useMemo(
    () => threads.filter((thread) => thread.messageCount > 0),
    [threads],
  );
  const projectThreadTitles = useMemo(
    () =>
      new Set([
        "EDA датасета с ценами в $1000",
        "Анализ комментариев Сбера в VK",
        "Дайджест новостей ИИ-агентов",
        "Ключевая ставка и депозиты за 24 месяца",
        "Выбор отпуска с картой и акциями Аэрофлота",
      ]),
    [],
  );
  const projectThreads = useMemo(
    () => visibleThreads.filter((thread) => projectThreadTitles.has(thread.title)),
    [projectThreadTitles, visibleThreads],
  );
  const chatThreads = useMemo(
    () => visibleThreads.filter((thread) => !projectThreadTitles.has(thread.title)),
    [projectThreadTitles, visibleThreads],
  );
  const [selectedId, setSelectedId] = useState(() => visibleThreads[0]?.id ?? threads[0]?.id);
  const selectedThread =
    threads.find((thread) => thread.id === selectedId) ?? visibleThreads[0] ?? threads[0];
  const trace = selectedThread.trace;
  const conversationTurns = useMemo(() => getConversationTurns(trace), [trace]);
  const animatePlayback = selectedThread.id !== visibleThreads[0]?.id;
  const displayedTurns = conversationTurns.slice(0, visibleTurnCount);

  const selectThread = (threadId: string) => {
    setSelectedId(threadId);
    setDraft("");
    setShowFollowUps(false);
    setVisibleTurnCount(threadId === visibleThreads[0]?.id ? Number.MAX_SAFE_INTEGER : 1);
    setPlaybackKey((value) => value + 1);
  };
  const showRecommendations = useCallback(() => setShowFollowUps(true), []);
  const showNextTurn = useCallback(() => setVisibleTurnCount((count) => count + 1), []);

  return (
    <div className="ga-window" aria-label="Интерактивный пример интерфейса GigaAgent">
      <aside className="ga-sidebar">
        <div className="ga-new-chat">
          <img className="sidebar-logo" src="/assets/gigachain_logo.svg" alt="" aria-hidden="true" />
          <span>Новый чат</span>
        </div>
        <div className="ga-sidebar-splitter" aria-hidden="true" />
        <div className="ga-sidebar-section">
          <span className="ga-sidebar-link">
            <Files size={14} />
            Документы
          </span>
          <div className="ga-sidebar-divider" aria-hidden="true" />
          <span className="ga-sidebar-heading ga-sidebar-link-projects">
            ПРОЕКТЫ
            <FolderPlus size={14} />
          </span>
          <span className="ga-project-row">
            <ChevronDown size={13} />
            <Folder size={14} />
            workspace
          </span>
          {projectThreads.map((thread) => (
            <button
              className={`ga-project-thread${thread.id === selectedThread.id ? " is-active" : ""}`}
              type="button"
              key={thread.id}
              onClick={() => selectThread(thread.id)}
              title={thread.title}
            >
              {thread.title}
            </button>
          ))}
          <div className="ga-sidebar-divider" aria-hidden="true" />
          <span className="ga-sidebar-heading ga-sidebar-link-plain">
            ЧАТЫ
            <MoreHorizontal size={15} />
          </span>
          {chatThreads.map((thread) => (
            <button
              className={`ga-chat-row${thread.id === selectedThread.id ? " is-active" : ""}`}
              type="button"
              key={thread.id}
              onClick={() => selectThread(thread.id)}
              title={thread.title}
            >
              {thread.title}
            </button>
          ))}
        </div>
        <div className="ga-sidebar-account">
          <span className="ga-account-avatar" aria-hidden="true">
            <User size={16} />
          </span>
          <span>user@example.com</span>
        </div>
      </aside>

      <div className="ga-chat">
        <div className="ga-message-stream" aria-live="polite">
          {displayedTurns.map((turn, index) => (
            <div className="ga-conversation-turn" key={turn.user.index}>
              <div className="ga-user-turn">
                <article className="ga-user-message">
                  <p>{turn.user.content}</p>
                </article>
                {turn.user.attachments?.map((attachment) => (
                  <span className="ga-user-attachment" key={attachment.id ?? attachment.sandbox_path}>
                    <span className="ga-user-attachment-icon" aria-hidden>
                      <FileSpreadsheet size={18} />
                    </span>
                    <span className="ga-user-attachment-copy">
                      <strong>{attachment.original_name ?? "Вложение"}</strong>
                      <small>{formatFileMeta(attachment.original_name, attachment.size)}</small>
                    </span>
                  </span>
                ))}
              </div>
              <article className="ga-assistant-message">
                <AgentRun
                  key={`${playbackKey}-${turn.user.index}`}
                  trace={{ ...trace, prompt: turn.user.content, messages: turn.messages }}
                  animate={animatePlayback}
                  playbackKey={playbackKey}
                  onPlaybackComplete={
                    index === displayedTurns.length - 1
                      ? index === conversationTurns.length - 1
                        ? showRecommendations
                        : showNextTurn
                      : undefined
                  }
                />
              </article>
            </div>
          ))}
          {showFollowUps && trace.followUps && trace.followUps.length > 0 && (
            <div className="ga-follow-ups" aria-label="Рекомендации для продолжения">
              {trace.followUps.map((recommendation) => (
                <button type="button" key={recommendation} onClick={() => setDraft(recommendation)}>
                  {recommendation}
                </button>
              ))}
            </div>
          )}
        </div>
        <InputArea
          message={draft}
          onMessageChange={setDraft}
          showDeepResearch={selectedThread.title === "Дайджест новостей ИИ-агентов"}
        />
      </div>
    </div>
  );
}

interface ConversationTurn {
  user: TraceMessage;
  messages: TraceMessage[];
}

function getConversationTurns(trace: TraceDemo): ConversationTurn[] {
  const turns: ConversationTurn[] = [];

  for (const message of trace.messages) {
    if (message.role === "user") {
      turns.push({ user: message, messages: [] });
    } else {
      turns.at(-1)?.messages.push(message);
    }
  }

  return turns;
}

function formatFileMeta(name?: string, bytes?: number) {
  const extension = name?.split(".").at(-1)?.toUpperCase() ?? "ФАЙЛ";
  if (!bytes) return extension;
  const size = bytes < 1024 ? `${bytes} Б` : `${Math.round(bytes / 1024)} КБ`;
  return `${extension} · ${size}`;
}
