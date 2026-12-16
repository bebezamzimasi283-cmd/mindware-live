"use client";

import { Room, RoomEvent, Track } from "livekit-client";
import { useCallback, useEffect, useRef, useState } from "react";

const MAX_CHAT_LENGTH = 280;
const GIFT_OPTIONS = [
  { id: "rose", label: "🌹 Rose", price: "R20" },
  { id: "heart", label: "💖 Heart", price: "R50" },
  { id: "crown", label: "👑 Crown", price: "R100" },
];

export default function LiveRoom() {
  const [name, setName] = useState("");
  const [hostCode, setHostCode] = useState("");
  const [role, setRole] = useState("viewer");
  const [connected, setConnected] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [viewerCount, setViewerCount] = useState(0);
  const [messages, setMessages] = useState([]);
  const [gifts, setGifts] = useState([]);
  const [chatText, setChatText] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [giftError, setGiftError] = useState("");
  const roomRef = useRef(null);
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const messageId = useRef(0);

  const loadRecentGifts = useCallback(async () => {
    try {
      const response = await fetch("/api/payments/recent", { cache: "no-store" });
      if (!response.ok) {
        setGiftError("Gift activity is temporarily unavailable.");
        return;
      }
      const recentGifts = await response.json();
      if (Array.isArray(recentGifts)) {
        setGifts(recentGifts);
        setGiftError("");
      }
    } catch (loadError) {
      console.error("Could not load recent gifts:", loadError);
      setGiftError("Gift activity is temporarily unavailable.");
    }
  }, []);

  useEffect(() => {
    loadRecentGifts();
    const timer = window.setInterval(loadRecentGifts, 8000);
    return () => window.clearInterval(timer);
  }, [loadRecentGifts]);

  useEffect(
    () => () => {
      roomRef.current?.disconnect();
    },
    [],
  );

  async function connectToRoom(selectedRole) {
    setError("");
    setNotice("");

    if (!ageConfirmed) {
      setError("Confirm that you are 18 or older before joining.");
      return;
    }
    if (!/^[\p{L}\p{N} _.-]{1,24}$/u.test(name.trim())) {
      setError("Choose a name of 1–24 letters, numbers, spaces, dots, or dashes.");
      return;
    }
    if (selectedRole === "host" && !hostCode) {
      setError("Enter the private host access code.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/livekit/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          role: selectedRole,
          hostCode: selectedRole === "host" ? hostCode : undefined,
        }),
      });
      const credentials = await response.json();
      if (!response.ok) throw new Error(credentials.error || "Could not join the room.");

      const room = new Room({ adaptiveStream: true, dynacast: true });
      roomRef.current = room;

      room.on(RoomEvent.TrackSubscribed, (track, _publication, participant) => {
        const element = track.kind === Track.Kind.Video ? videoRef.current : audioRef.current;
        if (element) track.attach(element);
        if (track.kind === Track.Kind.Video && participant.metadata === "host") {
          setIsLive(true);
        }
      });
      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        const element = track.kind === Track.Kind.Video ? videoRef.current : audioRef.current;
        if (element) track.detach(element);
      });
      room.on(RoomEvent.ParticipantConnected, (participant) => {
        setViewerCount(room.remoteParticipants.size + 1);
        if (participant.metadata === "host") setIsLive(true);
      });
      room.on(RoomEvent.ParticipantDisconnected, (participant) => {
        setViewerCount(Math.max(1, room.remoteParticipants.size + 1));
        if (participant.metadata === "host") setIsLive(false);
      });
      room.on(RoomEvent.DataReceived, (payload, participant, _kind, topic) => {
        if (topic !== "chat") return;
        try {
          const event = JSON.parse(new TextDecoder().decode(payload));
          if (event.type === "chat" && typeof event.text === "string") {
            const text = event.text.trim().slice(0, MAX_CHAT_LENGTH);
            if (!text) return;
            setMessages((current) =>
              [...current, {
                id: ++messageId.current,
                name: participant?.name || "Guest",
                text,
              }].slice(-60),
            );
          } else if (event.type === "like") {
            setNotice(`${participant?.name || "A viewer"} sent ❤️`);
            window.setTimeout(() => setNotice(""), 2200);
          }
        } catch {
          setError("A chat message could not be read.");
        }
      });
      room.on(RoomEvent.Disconnected, () => {
        roomRef.current = null;
        setConnected(false);
        setIsLive(false);
        setViewerCount(0);
        if (videoRef.current) videoRef.current.srcObject = null;
        if (audioRef.current) audioRef.current.srcObject = null;
      });

      await room.connect(credentials.serverUrl, credentials.token);
      setRole(selectedRole);
      setConnected(true);
      setViewerCount(room.remoteParticipants.size + 1);
      setIsLive(
        selectedRole === "host" ||
          Array.from(room.remoteParticipants.values()).some(
            (participant) => participant.metadata === "host",
          ),
      );

      if (selectedRole === "host") {
        await room.localParticipant.setCameraEnabled(true);
        await room.localParticipant.setMicrophoneEnabled(true);
        const camera = room.localParticipant.getTrackPublication(Track.Source.Camera)?.track;
        if (camera && videoRef.current) camera.attach(videoRef.current);
      }
    } catch (connectionError) {
      roomRef.current?.disconnect();
      roomRef.current = null;
      setConnected(false);
      setIsLive(false);
      setError(connectionError.message || "Could not connect. Check the service setup and permissions.");
    } finally {
      setBusy(false);
    }
  }

  function disconnect() {
    roomRef.current?.disconnect();
    roomRef.current = null;
    setConnected(false);
    setIsLive(false);
    setViewerCount(0);
    if (videoRef.current) videoRef.current.srcObject = null;
    if (audioRef.current) audioRef.current.srcObject = null;
  }

  async function sendRoomEvent(event) {
    if (!roomRef.current) return;
    await roomRef.current.localParticipant.publishData(
      new TextEncoder().encode(JSON.stringify(event)),
      { reliable: true, topic: "chat" },
    );
  }

  async function sendChat(event) {
    event.preventDefault();
    const text = chatText.trim().slice(0, MAX_CHAT_LENGTH);
    if (!text || !roomRef.current) return;

    try {
      await sendRoomEvent({ type: "chat", text });
      setMessages((current) =>
        [...current, { id: ++messageId.current, name: name.trim(), text }].slice(-60),
      );
      setChatText("");
      setError("");
    } catch {
      setError("Your message could not be sent.");
    }
  }

  async function sendLike() {
    try {
      await sendRoomEvent({ type: "like" });
      setNotice("You sent ❤️");
      window.setTimeout(() => setNotice(""), 1800);
    } catch {
      setError("Your reaction could not be sent.");
    }
  }

  async function sendGift(giftId) {
    setError("");
    try {
      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ giftId, displayName: name.trim() || "Guest" }),
      });
      const checkout = await response.json();
      if (!response.ok) throw new Error(checkout.error || "Could not start checkout.");

      const form = document.createElement("form");
      form.method = "POST";
      form.action = checkout.action;
      for (const [key, value] of Object.entries(checkout.fields)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = String(value);
        form.appendChild(input);
      }
      document.body.appendChild(form);
      form.submit();
    } catch (checkoutError) {
      setError(checkoutError.message || "Could not start checkout.");
    }
  }

  async function shareApp() {
    try {
      if (navigator.share) {
        await navigator.share({ title: "MINDWARE LIVE", url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setNotice("Link copied to clipboard.");
        window.setTimeout(() => setNotice(""), 1800);
      }
    } catch (shareError) {
      if (shareError.name !== "AbortError") setError("Could not share the link.");
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="MINDWARE LIVE home">
          <span className="brand-mark">M</span>
          <span>MINDWARE <strong>LIVE</strong></span>
        </a>
        <div className={`live-status ${isLive ? "is-live" : ""}`}>
          <span className="status-dot" />
          {isLive ? "LIVE" : "WAITING"}
        </div>
        <div className="viewer-count" aria-live="polite">
          <span aria-hidden="true">◉</span> {connected ? viewerCount : "—"} viewers
        </div>
      </header>

      <div className="main-grid">
        <section className="stream-column" aria-label="Live stream">
          <div className="video-stage">
            <video
              ref={videoRef}
              className={`stream-video ${isLive ? "" : "stream-video-hidden"}`}
              autoPlay
              playsInline
              muted={role === "host"}
              aria-label={role === "host" ? "Your live camera preview" : "Live stream"}
            />
            <audio ref={audioRef} autoPlay playsInline className="sr-only" />
            {!isLive && (
              <div className="stage-empty">
                <div className="robot-mark" aria-hidden="true">🤖</div>
                <p className="eyebrow">MINDWARE LIVE</p>
                <h1>{connected ? "You’re in the room" : "A live community for Africa"}</h1>
                <p>
                  {connected
                    ? "The host hasn’t started streaming yet. Stay tuned."
                    : "Join the conversation or go live with the community."}
                </p>
              </div>
            )}
            {isLive && <div className="stream-caption">Mzimasi Bebeza · @Mindware_Official</div>}
            {notice && <div className="toast" role="status">{notice}</div>}
          </div>

          <div className="stream-info">
            <div>
              <p className="eyebrow">FOR AFRICA</p>
              <h2>MINDWARE LIVE</h2>
              <p className="muted">Hosted by Mzimasi Bebeza · @Mindware_Official</p>
            </div>
            <button className="secondary-button" type="button" onClick={shareApp}>
              Share stream
            </button>
          </div>

          <section className="gift-section" aria-labelledby="gift-heading">
            <div className="section-heading">
              <div>
                <p className="eyebrow">SUPPORT THE STREAM</p>
                <h2 id="gift-heading">Send a gift</h2>
              </div>
              <span className="muted small">Secure checkout via PayFast</span>
            </div>
            <div className="gift-options">
              {GIFT_OPTIONS.map((gift) => (
                <button
                  className="gift-option"
                  type="button"
                  key={gift.id}
                  onClick={() => sendGift(gift.id)}
                  disabled={busy}
                >
                  <span>{gift.label}</span>
                  <strong>{gift.price}</strong>
                </button>
              ))}
            </div>
            <div className="recent-gifts" aria-live="polite">
              <span className="muted small">Recent gifts</span>
              {giftError ? (
                <span className="muted small">{giftError}</span>
              ) : gifts.length === 0 ? (
                <span className="muted small">No gifts yet</span>
              ) : (
                gifts.slice(0, 3).map((gift) => (
                  <span className="gift-pill" key={gift.id}>
                    ✨ {gift.displayName} · {gift.giftName}
                  </span>
                ))
              )}
            </div>
          </section>
        </section>

        <aside className="side-column">
          <section className="join-card" aria-labelledby="join-heading">
            <div className="section-heading">
              <div>
                <p className="eyebrow">JOIN THE ROOM</p>
                <h2 id="join-heading">{connected ? "You’re connected" : "Come on in"}</h2>
              </div>
              <span className="crown" aria-hidden="true">👑</span>
            </div>
            {!connected ? (
              <>
                <label className="field-label" htmlFor="display-name">Display name</label>
                <input
                  id="display-name"
                  className="text-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={24}
                  autoComplete="nickname"
                  placeholder="Your name"
                />
                <label className="field-label" htmlFor="host-code">Host access code</label>
                <input
                  id="host-code"
                  className="text-input"
                  value={hostCode}
                  onChange={(event) => setHostCode(event.target.value)}
                  type="password"
                  autoComplete="current-password"
                  placeholder="Leave blank to watch"
                />
                <label className="age-confirm">
                  <input
                    type="checkbox"
                    checked={ageConfirmed}
                    onChange={(event) => setAgeConfirmed(event.target.checked)}
                  />
                  <span>I confirm I am 18 or older.</span>
                </label>
                <div className="join-actions">
                  <button
                    className="primary-button"
                    type="button"
                    disabled={busy}
                    onClick={() => connectToRoom(hostCode ? "host" : "viewer")}
                  >
                    {busy ? "Connecting…" : hostCode ? "Go live" : "Watch live"}
                  </button>
                </div>
                <p className="helper-text">
                  Camera and microphone permissions are needed only when you go live.
                </p>
              </>
            ) : (
              <div className="connected-panel">
                <p>
                  Joined as <strong>{name.trim()}</strong> ({role}).
                </p>
                {role === "host" && (
                  <p className="helper-text">Your camera and microphone are being shared with viewers.</p>
                )}
                <button className="secondary-button full-width" type="button" onClick={disconnect}>
                  Leave room
                </button>
              </div>
            )}
            {error && <p className="error-message" role="alert">{error}</p>}
          </section>

          <section className="chat-card" aria-label="Live chat">
            <div className="section-heading chat-heading">
              <div>
                <p className="eyebrow">COMMUNITY</p>
                <h2>Live chat</h2>
              </div>
              <span className="chat-lock">{connected ? "Connected" : "Join to chat"}</span>
            </div>
            <div className="chat-messages" aria-live="polite">
              {messages.length === 0 ? (
                <div className="chat-empty">Say hello when you join the room.</div>
              ) : (
                messages.map((message) => (
                  <p className="chat-message" key={message.id}>
                    <strong>{message.name}</strong>
                    <span>{message.text}</span>
                  </p>
                ))
              )}
            </div>
            <form className="chat-form" onSubmit={sendChat}>
              <input
                className="text-input"
                value={chatText}
                onChange={(event) => setChatText(event.target.value.slice(0, MAX_CHAT_LENGTH))}
                maxLength={MAX_CHAT_LENGTH}
                placeholder={connected ? "Write a message…" : "Join the room to chat"}
                aria-label="Chat message"
                disabled={!connected}
              />
              <button
                className="send-button"
                type="submit"
                disabled={!connected || !chatText.trim()}
                aria-label="Send message"
              >
                Send
              </button>
            </form>
            <div className="chat-actions">
              <span className="muted small">Be kind. No nudity or harassment.</span>
              <button className="like-button" type="button" onClick={sendLike} disabled={!connected}>
                ❤️ Like
              </button>
            </div>
          </section>
          <p className="safety-note">
            18+ only. This room is public. Do not share private or financial information.
          </p>
        </aside>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} MINDWARE LIVE</span>
        <span>Live video by LiveKit · Payments by PayFast</span>
      </footer>
    </main>
  );
}
