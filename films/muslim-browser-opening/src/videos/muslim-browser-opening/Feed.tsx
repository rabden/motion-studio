import {
  Bell,
  Earth,
  Ellipsis,
  Heart,
  House,
  Menu,
  MessageCircle,
  MonitorPlay,
  Plus,
  Search,
  Store,
  ThumbsUp,
  UsersRound,
  X,
} from "lucide-react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { AddressBar, Navigation, StatusBar, shortcut } from "./Browser";
import { center, feedLayout, mix, screen } from "./camera";

const posts = [
  {
    image: "ferry-friends",
    name: "Omar Faris",
    time: "2h",
    caption: "We nearly missed this ferry. Glad we didn’t.",
    likes: "1.2K",
    comments: "86",
    shares: "24",
  },
  {
    image: "amalfi-lemon",
    name: "The Coastal Journal",
    time: "4h",
    caption: "A quiet morning above Positano.",
    likes: "3.8K",
    comments: "142",
    shares: "57",
  },
  {
    image: "alpine-trail",
    name: "Samir Hasan",
    time: "5h",
    caption: "Our lunch spot above Lauterbrunnen.",
    likes: "928",
    comments: "63",
    shares: "18",
  },
  {
    image: "pier-evening",
    name: "Yusuf Rahman",
    time: "6h",
    caption: "Blue hour on the harbor pier.",
    likes: "1.6K",
    comments: "74",
    shares: "31",
  },
];
const blue = "#0866ff";
const gray = "#65676b";
const row = { display: "flex", alignItems: "center" };
const middle = { ...row, justifyContent: "center" };

function Masthead() {
  return (
    <div style={{ height: feedLayout.masthead, background: "white" }}>
      <div style={{ ...row, padding: "0 12px", height: 52, gap: 9 }}>
        <div
          style={{
            fontSize: 32,
            letterSpacing: -0.85,
            fontWeight: 700,
            color: blue,
            WebkitTextStroke: `.5px ${blue}`,
            flex: 1,
            marginTop: -4,
          }}
        >
          facebook
        </div>
        {[
          <Plus key="add" strokeWidth={3} size={23} />,
          <Search key="search" strokeWidth={2.8} size={21} />,
          <svg key="messenger" width="22" height="22" viewBox="0 0 24 24">
            <path d="M12 1C5.8 1 1 5.6 1 11.8c0 3.4 1.5 6.3 3.9 8.2l.1 2.3q.1 1.1 1.2.8L9 22q1.3.5 3 .5c6.2 0 11-4.6 11-10.7S18.2 1 12 1Z" />
            <path
              fill="#e4e6eb"
              d="m5.3 15.4 4-6.2q.7-.9 1.7-.1l2.6 1.9 5.1-3.1-4.1 6.3q-.7.9-1.7.1l-2.7-2Z"
            />
          </svg>,
        ].map((icon) => (
          <div
            key={icon.key}
            style={{
              ...middle,
              borderRadius: 20,
              width: 35,
              height: 35,
              background: "#e4e6eb",
            }}
          >
            {icon}
          </div>
        ))}
      </div>
      <div style={{ ...row, height: 44, borderBottom: "1px solid #d5d8dc" }}>
        {[House, UsersRound, MonitorPlay, Store, Bell, Menu].map((Icon, i) => (
          <div
            key={i}
            style={{
              ...middle,
              flex: 1,
              position: "relative",
              height: 44,
              borderBottom: `3px solid ${i === 0 ? blue : "transparent"}`,
            }}
          >
            <Icon
              size={25}
              color={i === 0 ? blue : gray}
              fill={i === 0 ? blue : "none"}
              strokeWidth={1.95}
            />
            {i === 4 && (
              <div
                style={{
                  ...middle,
                  position: "absolute",
                  top: 0,
                  left: 35,
                  width: 18,
                  height: 18,
                  borderRadius: 12,
                  background: "#e41e3f",
                  color: "white",
                  fontSize: 10,
                  fontWeight: 700,
                  border: "1.5px solid white",
                }}
              >
                3
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Reactions() {
  return (
    <div style={{ ...row, marginRight: 5 }}>
      <div
        style={{
          ...middle,
          width: 18,
          height: 18,
          borderRadius: 10,
          background: "linear-gradient(#22a7ff,#0866ff)",
          zIndex: 3,
          border: "1.4px solid white",
        }}
      >
        <ThumbsUp size={10} stroke="white" fill="white" strokeWidth={2} />
      </div>
      <div
        style={{
          ...middle,
          width: 18,
          height: 18,
          borderRadius: 10,
          background: "linear-gradient(#ff7096,#e70030)",
          marginLeft: -4,
          zIndex: 2,
          border: "1.4px solid white",
        }}
      >
        <Heart size={10.5} stroke="white" fill="white" />
      </div>
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        style={{ marginLeft: -4 }}
      >
        <circle cx="9" cy="9" r="7.7" fill="#ffcb42" />
        <path
          d="M4.5 5.5Q6 4 7 5M11 5q1-1 2.5.5"
          stroke="#743511"
          strokeWidth=".85"
          fill="none"
          strokeLinecap="round"
        />
        <g fill="#532615">
          <ellipse cx="6.3" cy="7.8" rx="1" ry="1.5" />
          <ellipse cx="11.7" cy="7.8" rx="1" ry="1.5" />
          <ellipse cx="9" cy="12.1" rx="1.7" ry="2.4" />
        </g>
      </svg>
    </div>
  );
}

function Avatar({ image, size }: { image: string; size: number }) {
  return (
    <Img
      src={staticFile(`${image}-avatar.jpg`)}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: "0.5px solid #0002",
      }}
    />
  );
}

function Post({ post }: { post: (typeof posts)[number] }) {
  const { image, name, caption, likes, comments, shares, time } = post;
  return (
    <div style={{ background: "white" }}>
      <div
        style={{
          ...row,
          padding: "0 13px",
          height: feedLayout.byline,
          gap: 10,
        }}
      >
        <div
          style={{
            ...middle,
            width: 43,
            height: 43,
            border: `2px solid ${blue}`,
            borderRadius: "50%",
          }}
        >
          <Avatar image={image} size={36} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              ...row,
              gap: 5,
              fontSize: 16,
              lineHeight: "20px",
              fontWeight: 700,
            }}
          >
            {name}
            {image === "amalfi-lemon" && (
              <span style={{ fontSize: 14.5, color: blue, fontWeight: 600 }}>
                {" "}
                · Follow
              </span>
            )}
          </div>
          <div
            style={{
              ...row,
              gap: 4,
              marginTop: 2,
              fontSize: 13,
              color: gray,
              fontWeight: 500,
            }}
          >
            {time} · <Earth size={12} />
          </div>
        </div>
        <Ellipsis size={22} color={gray} strokeWidth={2.5} />
        <X size={23} color={gray} style={{ marginLeft: 6 }} />
      </div>
      <div
        style={{
          padding: "0 13px",
          fontSize: 16,
          lineHeight: "20px",
          height: feedLayout.caption,
        }}
      >
        {caption}
      </div>
      <Img
        src={staticFile(`${image}.jpg`)}
        style={{
          display: "block",
          width: screen.width,
          height: feedLayout.photo,
          objectFit: "cover",
        }}
      />
      <div
        style={{
          ...row,
          padding: "0 13px",
          height: feedLayout.stats,
          fontSize: 14,
          color: gray,
        }}
      >
        <Reactions />
        {likes}
        <span style={{ marginLeft: "auto" }}>{comments} comments</span>
        <span style={{ marginLeft: 11 }}>{shares} shares</span>
      </div>
      <div
        style={{
          ...row,
          height: feedLayout.actions,
          margin: "0 12px",
          borderTop: "1px solid #dadde1",
          fontSize: 14.5,
          fontWeight: 600,
          color: "#5f6368",
        }}
      >
        <div style={{ ...middle, gap: 7, flex: 1 }}>
          <ThumbsUp size={19} />
          Like
        </div>
        <div style={{ ...middle, gap: 7, flex: 1.2 }}>
          <MessageCircle size={19} />
          Comment
        </div>
        <div style={{ ...middle, gap: 7, flex: 1 }}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="m13 3 10 9-10 9v-5Q6 15 2 21 2 10 13 8Z" />
          </svg>
          Share
        </div>
      </div>
    </div>
  );
}

function Discussion() {
  return (
    <div
      style={{ background: "white", padding: "2px 13px 32px", fontSize: 14 }}
    >
      <div style={{ color: gray, fontWeight: 600 }}>View more comments</div>
      {[
        "How long was the hike up?",
        "Just under two hours from the village.",
      ].map((text, i) => {
        const author = posts[i === 0 ? 0 : 2];
        return (
          <div
            key={text}
            style={{
              display: "flex",
              gap: 8,
              marginTop: 10,
              paddingLeft: i * 40,
            }}
          >
            <Avatar image={author.image} size={32 - i * 6} />
            <div>
              <div
                style={{
                  background: "#f0f2f5",
                  borderRadius: 17,
                  padding: "8px 13px",
                  lineHeight: "18px",
                }}
              >
                <strong>{author.name}</strong>
                <br />
                {text}
              </div>
              <div
                style={{
                  margin: "3px 12px",
                  display: "flex",
                  gap: 12,
                  fontSize: 12,
                  color: gray,
                  fontWeight: 600,
                }}
              >
                {3 - i}h<span>Like</span>
                <span>Reply</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// The web page is revealed from the pressed tile. Its crop and the camera
// share the same interpolation, so the traveler's post never slides off it.
export function Feed({
  aperture,
  launch,
  scroll,
  harbor = false,
}: {
  aperture: number;
  launch: number;
  scroll: number;
  harbor?: boolean;
}) {
  const half = (shortcut.size * 1.05 * aperture) / 2;
  const dx = (shortcut.x - center.x) * (1 - launch);
  const dy = (shortcut.y - feedLayout.focalY) * (1 - launch);
  const vertical = mix(half, center.y + 40, launch * (0.32 + 0.68 * launch));
  const horizontal = mix(half, center.x, launch);
  return (
    <AbsoluteFill
      style={{
        background: "#efefef",
        color: "#141518",
        transform: `translate(${dx}px,${dy}px)`,
        clipPath:
          launch === 1
            ? undefined
            : `inset(${feedLayout.focalY - vertical}px ${center.x - horizontal}px ${screen.height - feedLayout.focalY - vertical}px ${center.x - horizontal}px round ${15 * (1 - launch)}px)`,
      }}
    >
      <StatusBar />
      <AddressBar />
      <Masthead />
      <div style={{ overflow: "hidden", background: "#c9ccd1", flex: 1 }}>
        <div style={{ transform: `translateY(${-scroll}px)` }}>
          {posts.slice(0, 3).map((post) => (
            <div key={post.image} style={{ paddingTop: feedLayout.gutter }}>
              <Post post={post} />
            </div>
          ))}
          <Discussion />
          {harbor && (
            <div style={{ paddingTop: feedLayout.gutter }}>
              <Post post={posts[3]} />
            </div>
          )}
        </div>
      </div>
      <Navigation />
    </AbsoluteFill>
  );
}
