import { Img, staticFile } from "remotion";
import { AddressBar, Navigation, StatusBar } from "../muslim-browser-opening/Browser";
import { mix, ramp } from "../muslim-browser-opening/camera";

const row = { display: "flex", alignItems: "center" } as const;

function Header() {
  return (
    <div
      style={{
        ...row,
        height: 44,
        padding: "0 12px",
        justifyContent: "space-between",
        borderBottom: "1px solid #efefef",
        background: "white",
      }}
    >
      <div style={{ ...row, gap: 6 }}>
        <div
          style={{
            width: 26,
            height: 18,
            borderRadius: 5,
            background: "#ff0033",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
            <polygon points="8,5 19,12 8,19" />
          </svg>
        </div>
        <span style={{ fontSize: 16.5, fontWeight: 700, letterSpacing: -0.4 }}>
          YouTube
        </span>
      </div>
      <div style={{ ...row, gap: 13, color: "#0f0f0f" }}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
        </svg>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
          <circle cx="11" cy="11" r="7" />
          <line x1="20" y1="20" x2="16.2" y2="16.2" />
        </svg>
        <div
          style={{
            width: 23,
            height: 23,
            borderRadius: 12,
            background: "#14796b",
            color: "white",
            fontSize: 11,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          A
        </div>
      </div>
    </div>
  );
}

function Chip({ label, active }: { label: string; active?: boolean }) {
  return (
    <div
      style={{
        padding: "5px 11px",
        borderRadius: 8,
        background: active ? "#0f0f0f" : "#f2f2f2",
        color: active ? "white" : "#0f0f0f",
        fontSize: 11.5,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
}

export function YouTubeHome({ cardPress }: { cardPress: number }) {
  return (
    <div style={{ height: "100%", background: "white", color: "#0f0f0f" }}>
      <StatusBar />
      <AddressBar site="youtube" />
      <Header />
      <div style={{ ...row, gap: 7, padding: "8px 12px", borderBottom: "1px solid #f0f0f0" }}>
        <Chip label="All" active />
        <Chip label="Nasheed" />
        <Chip label="Podcasts" />
        <Chip label="Travel" />
      </div>
      <div style={{ transform: `scale(${cardPress})`, transformOrigin: "center top" }}>
        <div style={{ position: "relative", height: 214, background: "#14181a" }}>
          <Img
            src={staticFile("nasheed-stage.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              right: 8,
              bottom: 8,
              padding: "2px 6px",
              borderRadius: 4,
              background: "rgba(0,0,0,0.84)",
              color: "white",
              fontSize: 10.5,
              fontWeight: 600,
            }}
          >
            4:18
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, padding: "10px 12px 12px" }}>
          <Img
            src={staticFile("nasheed-avatar.jpg")}
            style={{ width: 34, height: 34, borderRadius: 17 }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.4, fontWeight: 600, lineHeight: 1.28 }}>
              Harbor Lights — a quiet nasheed
            </div>
            <div style={{ fontSize: 11, color: "#606060", marginTop: 3 }}>
              Noor Sessions · 128K views · 8 months ago
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "6px solid #f2f2f2", paddingTop: 8 }}>
        <div style={{ position: "relative", height: 188 }}>
          <Img
            src={staticFile("istanbul-tea.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              right: 8,
              bottom: 8,
              padding: "2px 6px",
              borderRadius: 4,
              background: "rgba(0,0,0,0.84)",
              color: "white",
              fontSize: 10.5,
              fontWeight: 600,
            }}
          >
            12:44
          </div>
        </div>
        <div style={{ padding: "10px 12px", fontSize: 13.2, fontWeight: 600 }}>
          Four days in Istanbul
          <div style={{ fontSize: 11, color: "#606060", fontWeight: 500, marginTop: 3 }}>
            Travel Notes · 79K views · 1 year ago
          </div>
        </div>
      </div>
      <Navigation />
    </div>
  );
}

export function YouTubeWatch({
  frame,
  music,
  menuPress,
  sheet,
}: {
  frame: number;
  music: number;
  menuPress: number;
  sheet: number;
}) {
  const progress = 18 + ramp(frame, 708, 1280) * 46;
  const lyric =
    frame < 980
      ? "The harbor lights stay on after the last boat."
      : "The last call fades along the water.";
  return (
    <div style={{ height: "100%", background: "white", color: "#0f0f0f", position: "relative" }}>
      <StatusBar />
      <AddressBar site="youtube" />
      <Header />
      <div style={{ position: "relative", height: 218, background: "#0d1114", overflow: "hidden" }}>
        <Img
          src={staticFile("nasheed-stage.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${1.04 + 0.03 * ramp(frame, 708, 1280)})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 96,
            background: "linear-gradient(transparent, rgba(0,0,0,0.66))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 10,
            right: 10,
            bottom: 28,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          {music > 0.02 && (
            <div
              style={{
                background: "rgba(12,12,14,0.86)",
                color: "white",
                fontSize: 13.4,
                fontWeight: 500,
                padding: "2px 8px",
                borderRadius: 4,
                opacity: music,
              }}
            >
              [ ♪ soft background music ]
            </div>
          )}
          <div
            style={{
              background: "rgba(10,12,14,0.84)",
              color: "white",
              fontSize: 13.4,
              fontWeight: 500,
              padding: "2px 8px",
              borderRadius: 4,
              textAlign: "center",
            }}
          >
            {lyric}
          </div>
        </div>
        <Waveform frame={frame} music={music} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: "rgba(255,255,255,0.28)" }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "#ff0033" }} />
        </div>
      </div>
      <div style={{ padding: "11px 13px 8px" }}>
        <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.26 }}>
          Harbor Lights — a quiet nasheed
        </div>
        <div style={{ fontSize: 11, color: "#606060", marginTop: 4 }}>
          128K views · 8 months ago
        </div>
        <div style={{ ...row, justifyContent: "space-between", marginTop: 11 }}>
          <div style={{ ...row, gap: 9 }}>
            <Img
              src={staticFile("nasheed-avatar.jpg")}
              style={{ width: 32, height: 32, borderRadius: 16 }}
            />
            <div>
              <div style={{ fontSize: 12.8, fontWeight: 700 }}>Noor Sessions</div>
              <div style={{ fontSize: 11, color: "#606060" }}>86K</div>
            </div>
          </div>
          <div
            style={{
              padding: "6px 13px",
              borderRadius: 18,
              background: "#0f0f0f",
              color: "white",
              fontSize: 11.2,
              fontWeight: 600,
            }}
          >
            Subscribe
          </div>
        </div>
        <div style={{ ...row, gap: 7, marginTop: 11 }}>
          {["Like  4.1K", "Share", "Save"].map((label) => (
            <div
              key={label}
              style={{
                height: 30,
                padding: "0 11px",
                borderRadius: 15,
                background: "#f2f2f2",
                fontSize: 11,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
              }}
            >
              {label}
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 14,
            padding: "10px 12px",
            borderRadius: 12,
            background: "#f2f2f2",
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700 }}>
            Comments <span style={{ fontWeight: 500, color: "#606060" }}>214</span>
          </div>
          <div style={{ ...row, gap: 8, marginTop: 8 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                background: "#2c5282",
                color: "white",
                fontSize: 10,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              S
            </div>
            <div style={{ fontSize: 11.5, lineHeight: 1.3, color: "#0f0f0f" }}>
              Listening from the late train.
            </div>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <div style={{ position: "relative", height: 112, borderRadius: 10, overflow: "hidden" }}>
            <Img
              src={staticFile("istanbul-tea.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                right: 7,
                bottom: 7,
                padding: "2px 5px",
                borderRadius: 4,
                background: "rgba(0,0,0,0.82)",
                color: "white",
                fontSize: 10,
                fontWeight: 600,
              }}
            >
              12:44
            </div>
          </div>
          <div style={{ fontSize: 12.4, fontWeight: 600, marginTop: 8 }}>
            Four days in Istanbul
          </div>
        </div>
      </div>
      <div style={{ opacity: 1 - sheet * 0.35 }}>
        <Navigation menuPress={menuPress} />
      </div>
      {sheet > 0 && <Sheet sheet={sheet} musicOff={1 - music} />}
    </div>
  );
}

function Waveform({ frame, music }: { frame: number; music: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 12,
        right: 12,
        bottom: 8,
        height: 16,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 2,
      }}
    >
      {Array.from({ length: 26 }, (_, i) => {
        const voice = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.19 + i * 0.62));
        const bed = 0.3 + 0.7 * Math.abs(Math.sin(frame * 0.11 + i * 1.05));
        const warm = music > 0.2 && bed >= voice;
        const height = 3 + 12 * Math.min(1, voice * 0.72 + bed * 0.55 * music);
        return (
          <div
            key={i}
            style={{
              width: 3,
              height,
              borderRadius: 1.5,
              background: warm ? "#e0a15a" : "#7dcdc0",
              opacity: warm ? 0.55 + 0.45 * music : 0.92,
            }}
          />
        );
      })}
    </div>
  );
}

function Toggle({ on, card = false }: { on: number; card?: boolean }) {
  const travel = mix(0, 18, on);
  const track = card
    ? "#ffffff"
    : `rgb(${Math.round(mix(231, 20, on))}, ${Math.round(mix(239, 121, on))}, ${Math.round(mix(234, 107, on))})`;
  const knob = card
    ? "#14796b"
    : `rgb(${Math.round(mix(61, 255, on))}, ${Math.round(mix(71, 255, on))}, ${Math.round(mix(69, 255, on))})`;
  return (
    <div
      style={{
        width: 46,
        height: 26,
        borderRadius: 13,
        background: track,
        border: card ? "none" : `1.6px solid ${on > 0.5 ? "#14796b" : "#8aa09a"}`,
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 4,
          left: 4 + travel,
          width: 16,
          height: 16,
          borderRadius: 8,
          background: knob,
        }}
      />
    </div>
  );
}

function Sheet({ sheet, musicOff }: { sheet: number; musicOff: number }) {
  const y = mix(420, 0, sheet);
  const cell = {
    height: 54,
    borderRadius: 16,
    background: "#e7efea",
    padding: "0 11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  } as const;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: "28px 28px 0 0",
        background: "#f4faf8",
        padding: "12px 16px 18px",
        boxShadow: "0 -14px 44px rgba(9,24,28,0.28)",
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          width: 34,
          height: 3.5,
          borderRadius: 2,
          background: "#4a5452",
          margin: "0 auto 16px",
        }}
      />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <div style={{ ...cell, background: "#14796b", color: "white" }}>
          <span style={{ fontSize: 12, fontWeight: 600 }}>Blur Haram</span>
          <Toggle on={1} card />
        </div>
        <div style={cell}>
          <span style={{ fontSize: 11.8, fontWeight: 500 }}>Masjid Mode</span>
          <Toggle on={0} />
        </div>
        <div style={cell}>
          <span style={{ fontSize: 11.8, fontWeight: 500 }}>Private Mode</span>
          <Toggle on={0} />
        </div>
        <div style={cell}>
          <span style={{ fontSize: 11.4, fontWeight: 500 }}>Desktop Mode</span>
          <Toggle on={0} />
        </div>
      </div>
      <div style={{ ...cell, padding: "0 14px", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: "#1c2422" }}>
          Remove Music (Beta)
        </span>
        <Toggle on={musicOff} />
      </div>
    </div>
  );
}
