import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  HousePlus,
  LockKeyhole,
  Menu,
  Plus,
  RotateCw,
  Search,
  Smartphone,
} from "lucide-react";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Screen coordinates, excluding the 9px bezel. The same anchor drives the
// app grid, the lens and the mask which opens into the first feed photo.
export const shortcut = { x: 70.25, y: 320, size: 54 };
const teal = "#14796B";
const row = { display: "flex", alignItems: "center" };
const centered = { ...row, justifyContent: "center" };

export function StatusBar() {
  return (
    <div
      style={{
        ...row,
        justifyContent: "space-between",
        height: 36,
        padding: "0 22px",
        fontWeight: 600,
        fontSize: 12.5,
      }}
    >
      12:00
      <div style={{ ...row, gap: 5, fontSize: 10.5 }}>
        <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor">
          <path d="M.3 3a11 11 0 0 1 14.4 0l-7.2 9Z" />
        </svg>
        3G
        <svg width="26" height="14" viewBox="0 0 26 14" fill="currentColor">
          <path d="M0 13 11 2v11zM20 0h3v2h-3z" />
          <rect x="17.5" y="1.5" width="8" height="12" rx="1.6" />
        </svg>
      </div>
    </div>
  );
}

export function Navigation({
  home = false,
  menuPress = 1,
}: {
  home?: boolean;
  menuPress?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: 62,
        background: "white",
        color: "#181e1c",
        borderTop: "1px solid #eaefed",
      }}
    >
      <div
        style={{
          ...row,
          height: 49,
          padding: "0 14px",
          justifyContent: "space-around",
        }}
      >
        <ChevronLeft size={21} color={home ? "#8d9694" : undefined} />
        <ChevronRight size={21} color="#8d9694" />
        <div
          style={{
            ...centered,
            width: 56,
            height: 34,
            borderRadius: 22,
            background: "#d6ece4",
          }}
        >
          <HousePlus size={19} />
        </div>
        <div
          style={{
            ...centered,
            width: 21,
            height: 21,
            border: "1.8px solid",
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          8
        </div>
        <div style={{ transform: `scale(${menuPress})` }}>
          <Menu size={20} />
        </div>
      </div>
      <div
        style={{
          margin: "2px auto",
          width: 112,
          height: 3.5,
          borderRadius: 5,
          background: "#4a5250",
        }}
      />
    </div>
  );
}

function FacebookIcon({ size = 37 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="#0866ff">
      <circle cx="20" cy="20" r="20" />
      <path
        fill="white"
        d="M16.7 39.8V25h-5v-6.2h5v-4.2C16.7 9.4 19.5 6.4 25 6.4c1.6 0 3.6.3 4.5.5v5.4h-3c-2.4 0-3.3 1.4-3.3 3.3v3.2h6.1l-1 6.2h-5.1v14.8z"
      />
    </svg>
  );
}

function YouTubeMark({ size = 23 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 37 26">
      <path
        fill="#ff0033"
        d="M3 2C6-.6 31-.6 34 2s3 19.4 0 22c-3 2.6-28 2.6-31 0S0 4.6 3 2"
      />
      <path fill="white" d="M15 7.5 25 13l-10 5.5Z" />
    </svg>
  );
}

export function AddressBar({ site = "facebook" }: { site?: "facebook" | "youtube" }) {
  const youtube = site === "youtube";
  return (
    <div
      style={{
        background: "#efefef",
        padding: "4px 12px 9px",
        borderBottom: "1px solid #e1e4e3",
      }}
    >
      <div
        style={{
          ...row,
          height: 38,
          background: "#dce2e0",
          borderRadius: 99,
          padding: "0 11px 0 8px",
          gap: 9,
          fontSize: 13.5,
          fontWeight: 500,
        }}
      >
        {youtube ? <YouTubeMark /> : <FacebookIcon size={23} />}
        <LockKeyhole color={teal} size={13} strokeWidth={2.5} />
        <span style={{ flex: 1 }}>{youtube ? "m.youtube.com" : "m.facebook.com"}</span>
        <RotateCw size={17} />
        <EllipsisVertical size={17} strokeWidth={3} />
      </div>
    </div>
  );
}

function Google() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

const apps = [
  ["Facebook", <FacebookIcon key="facebook" />],
  [
    "YouTube",
    <svg key="youtube" width="37" height="26" viewBox="0 0 37 26">
      <path
        fill="#ff0033"
        d="M3 2C6-.6 31-.6 34 2s3 19.4 0 22c-3 2.6-28 2.6-31 0S0 4.6 3 2"
      />
      <path fill="white" d="M15 7.5 25 13l-10 5.5Z" />
    </svg>,
  ],
  [
    "Instagram",
    <svg
      key="instagram"
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      stroke="white"
      strokeWidth={2.6}
      style={{
        borderRadius: 10,
        background:
          "radial-gradient(circle at 24% 106%,#fdf497 4%,#fd5949 44%,#d6249f 64%,#445ade 94%)",
      }}
    >
      <rect x="6" y="6" width="24" height="24" rx="7" />
      <circle cx="18" cy="18" r={5.9} />
      <circle cx="25.1" cy="10.9" r="1.6" stroke="none" fill="white" />
    </svg>,
  ],
  [
    "LinkedIn",
    <div
      key="linkedin"
      style={{
        ...centered,
        color: "white",
        background: "#0a66c2",
        borderRadius: 6,
        fontWeight: 700,
        fontSize: 27,
        width: 34,
        height: 34,
        letterSpacing: -1,
      }}
    >
      in
    </div>,
  ],
  ["Add", <Plus key="add" strokeWidth={1.6} size={22} />],
] as const;

export function Home({
  press,
  reveal,
  appsOpacity,
  youtubePress = 1,
}: {
  press: number;
  reveal: number;
  appsOpacity: number;
  youtubePress?: number;
}) {
  return (
    <AbsoluteFill style={{ color: "white" }}>
      <Img
        src={staticFile("home.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <AbsoluteFill
        style={{
          opacity: reveal,
          background:
            "linear-gradient(#10161a45,#100e0c22 48%,#08060433 72%,#080604aa)",
        }}
      >
        <StatusBar />
        <div
          style={{
            ...row,
            gap: 9,
            margin: "56px 22px 0",
            height: 50,
            borderRadius: 25,
            padding: "0 18px 0 14px",
            background: "#eff4f3",
            color: "#4d5654",
            fontSize: 15,
            boxShadow: "0 6px 22px #0003",
          }}
        >
          <ChevronDown size={13} />
          <Google />
          <span style={{ flex: 1 }}>Halal search</span>
          <Search size={19} />
        </div>
        <div
          style={{
            ...row,
            margin: "42px 22px 0",
            height: 30,
            justifyContent: "space-between",
            fontSize: 12.2,
            fontWeight: 500,
          }}
        >
          <div
            style={{
              ...row,
              gap: 6,
              height: 30,
              padding: "0 11px",
              background: "#ffffff38",
              border: "1px solid #ffffff40",
              borderRadius: 16,
              fontWeight: 600,
            }}
          >
            <Smartphone size={12} />
            App Mode
          </div>
          <div style={{ height: 14, width: 1, background: "#ffffff60" }} />
          Favourites<span>News</span>AI
          <Plus size={15} />
        </div>
        <div
          style={{
            margin: "16px 18px 0",
            padding: "16px 16px 20px",
            borderRadius: 24,
            border: "1px solid #ffffff18",
            background: "rgba(28,30,24,0.60)",
          }}
        >
          <div
            style={{
              ...row,
              gap: 10,
              fontSize: 14.5,
              fontWeight: 600,
              marginBottom: 18,
              opacity: appsOpacity,
            }}
          >
            <div
              style={{
                ...centered,
                background: teal,
                width: 28,
                height: 28,
                borderRadius: 20,
              }}
            >
              <Smartphone size={15} />
            </div>
            Your apps
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "16px 12px",
              opacity: appsOpacity,
            }}
          >
            {apps.map(([name, icon]) => (
              <div
                key={name}
                style={{
                  ...row,
                  flexDirection: "column",
                  gap: 6,
                  fontWeight: 500,
                  fontSize: 11,
                }}
              >
                <div
                  style={{
                    ...centered,
                    width: shortcut.size,
                    height: shortcut.size,
                    borderRadius: 15,
                    ...(name === "Add"
                      ? {
                          border: "1.5px dashed #ffffff80",
                          background: "#ffffff10",
                        }
                      : { background: "white", boxShadow: "0 3px 10px #0003" }),
                    ...(name === "Facebook"
                      ? { transform: `scale(${press})` }
                      : {}),
                    ...(name === "YouTube"
                      ? { transform: `scale(${youtubePress})` }
                      : {}),
                  }}
                >
                  {icon}
                </div>
                {name}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            width: "100%",
            bottom: 84,
            textAlign: "center",
            fontSize: 11.2,
            textShadow: "0 1px 6px #000b",
          }}
        >
          What is meant for you will never miss you.
        </div>
        <Navigation home />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
