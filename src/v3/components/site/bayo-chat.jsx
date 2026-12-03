"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "@/v3/components/icons";
import { Bayo } from "@/v3/components/site/bayo";
import { BAYO_DISCLAIMER, BAYO_GREETING, REPLIES, START_CHIPS, matchIntent } from "@/v3/content/bayo-kb";

/**
 * Bayo's chat panel (client Figma "Astra - AI Assistant" interface, renamed Bayo).
 * Scripted answers from published Learnbay facts. Loaded on demand from FloatingActions.
 */
export default function BayoChat({ onClose, onHuman }) {
    const [msgs, setMsgs] = useState([{ id: 0, from: "bot", text: BAYO_GREETING }]);
    const [chips, setChips] = useState(START_CHIPS);
    const [typing, setTyping] = useState(false);
    const [draft, setDraft] = useState("");
    const listRef = useRef(null);
    const inputRef = useRef(null);
    const idRef = useRef(1);

    useEffect(() => {
        inputRef.current?.focus();
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    useEffect(() => {
        const el = listRef.current;
        if (el)
            el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }, [msgs, typing]);

    const respond = (intent, userText) => {
        setMsgs((m) => [...m, { id: idRef.current++, from: "user", text: userText }]);
        setChips([]);
        setTyping(true);
        const reply = REPLIES[intent] ?? REPLIES.fallback;
        window.setTimeout(() => {
            setTyping(false);
            setMsgs((m) => [...m, { id: idRef.current++, from: "bot", text: reply.text, link: reply.link }]);
            setChips(reply.chips ?? []);
            if (reply.action === "human")
                window.setTimeout(onHuman, 700);
        }, 650);
    };

    const send = (e) => {
        e.preventDefault();
        const text = draft.trim();
        if (!text)
            return;
        setDraft("");
        respond(matchIntent(text), text);
    };

    return (<div role="dialog" aria-modal="false" aria-label="Chat with Bayo" className="bayo-chat">
      <header className="bayo-chat-head">
        <span className="relative">
          <Bayo size={36}/>
        </span>
        <div className="min-w-0 flex-1">
          <p className="bayo-chat-name">Bayo</p>
          <p className="bayo-chat-status">
            <span aria-hidden className="bayo-chat-dot"/> Learnbay AI assistant
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="bayo-chat-close">
          <X aria-hidden strokeWidth={1.8} className="size-4"/>
        </button>
      </header>

      <div ref={listRef} className="bayo-chat-list" aria-live="polite">
        {msgs.map((m) => (<div key={m.id} className={m.from === "bot" ? "bayo-msg bayo-msg-bot" : "bayo-msg bayo-msg-user"}>
            <p>{m.text}</p>
            {m.link ? (<a href={m.link.href} className="bayo-msg-link">
                {m.link.label} <ArrowRight aria-hidden strokeWidth={2} className="size-3.5"/>
              </a>) : null}
          </div>))}
        {typing ? (<div className="bayo-msg bayo-msg-bot bayo-typing" aria-label="Bayo is typing">
            <span />
            <span />
            <span />
          </div>) : null}
        {chips.length ? (<div className="bayo-chips">
            {chips.map((c) => (<button key={c.id + c.label} type="button" className="bayo-chip" onClick={() => respond(c.id, c.label)}>
                {c.label}
              </button>))}
          </div>) : null}
      </div>

      <form onSubmit={send} className="bayo-chat-form">
        <label htmlFor="bayo-input" className="sr-only">
          Ask anything about Learnbay
        </label>
        <input id="bayo-input" ref={inputRef} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask anything about Learnbay..." autoComplete="off" className="bayo-chat-input"/>
        <button type="submit" aria-label="Send" className="bayo-chat-send" disabled={!draft.trim()}>
          <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
        </button>
      </form>
      <p className="bayo-chat-note">{BAYO_DISCLAIMER}</p>
    </div>);
}
