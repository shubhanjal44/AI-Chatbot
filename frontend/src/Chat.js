import React, { useState, useEffect, useRef } from "react";
import {
  Paper,
  Box,
  TextField,
  IconButton,
  Typography,

} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SendIcon from "@mui/icons-material/Send";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import AdbIcon from "@mui/icons-material/Adb";
import EmojiPicker from "emoji-picker-react";
import { useNavigate } from "react-router-dom";
import Layout from "./components/Layout";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

const Chat = () => {
  const theme = useTheme();
  const [messages, setMessages] = useState(() => {
    const stored = sessionStorage.getItem("chatMessages");
    return stored ? JSON.parse(stored) : [];
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const navigate = useNavigate();
  const endRef = useRef();

  useEffect(() => {
    sessionStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setShowEmoji(false);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: data.reply || "Sorry, no reply." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "An error occurred. Try again." },
      ]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const userBubbleStyle = {
    backgroundColor: theme.palette.mode === "light" ? "#007aff" : "#3b70d8",
    color: "white",
    padding: "12px 16px",
    borderRadius: "18px 18px 0 18px",
    maxWidth: "70%",
    alignSelf: "flex-end",
    boxShadow: "0 1px 4px rgba(0, 122, 255, 0.6)",
    marginBottom: "8px",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    fontSize: 16,
  };

  const aiBubbleStyle = {
    backgroundColor: theme.palette.mode === "light" ? "#f5f5f7" : "#22272e",
    color: theme.palette.mode === "light" ? "#24292f" : "#c9d1d9",
    padding: "12px 16px",
    borderRadius: "18px 18px 18px 0",
    maxWidth: "70%",
    alignSelf: "flex-start",
    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.1)",
    marginBottom: "8px",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    fontSize: 16,
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'",
  };

  return (
    <Layout>
      <Box
        display="flex"
        justifyContent="center"
        mb={2}
        sx={{
          animation: "aiAvatarBounce 2.5s cubic-bezier(.17,.67,.83,.67) infinite",
          "@keyframes aiAvatarBounce": {
            "0%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-15px)" },
            "100%": { transform: "translateY(0)" },
          },
        }}
      >
        <AdbIcon sx={{ fontSize: 60, color: "primary.main" }} />
      </Box>
      <Paper
        elevation={4}
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: 4,
          width: { xs: "100%", sm: 480, md: 700 },
          minHeight: { xs: 400, sm: 550, md: 580 },
          display: "flex",
          flexDirection: "column",
          background: theme.palette.background.paper,
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          mb={3}
          fontWeight={700}
          color="primary"
          sx={{ userSelect: "none" }}
        >
          AI Chat
        </Typography>

        <Box
          flex={1}
          sx={{
            mb: 2,
            height: { xs: 220, sm: 320, md: 400 },
            overflowY: "auto",
            pr: 2,
            display: "flex",
            flexDirection: "column",
            scrollbarWidth: "thin",
            "&::-webkit-scrollbar": { width: "8px" },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#cbd5e1",
              borderRadius: "20px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "#a1aab8",
            },
          }}
        >
          {messages.map((msg, idx) => (
            <Box
              key={idx}
              sx={msg.sender === "user" ? userBubbleStyle : aiBubbleStyle}
            >
              {msg.sender === "ai" ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || "");
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={
                            theme.palette.mode === "dark" ? oneDark : oneLight
                          }
                          language={match[1]}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {msg.text}
                </ReactMarkdown>
              ) : (
                msg.text
              )}
            </Box>
          ))}

          {loading && (
            <Box
              display="flex"
              alignItems="center"
              mb={1.5}
              gap={1}
              sx={{ ml: 0.5 }}
            >
              {[0, 1, 2].map((d) => (
                <Box
                  key={d}
                  sx={{
                    width: 7,
                    height: 7,
                    bgcolor: "#99a5e3",
                    borderRadius: "50%",
                    mx: 0.3,
                    animation: `typingDot 1s infinite ${d * 0.15}s`,
                    "@keyframes typingDot": {
                      "0%, 80%, 100%": { opacity: 0.4, transform: "scale(1)" },
                      "40%": { opacity: 1, transform: "scale(1.4)" },
                    },
                  }}
                />
              ))}
              <Typography variant="body2" color="text.secondary">
                AI is typing…
              </Typography>
            </Box>
          )}

          <div ref={endRef}></div>
        </Box>

        <Box display="flex" gap={1} mt="auto" position="relative">
          <TextField
            fullWidth
            placeholder="Type your message here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            minRows={1}
            maxRows={6}
            multiline
            variant="outlined"
            disabled={loading}
            sx={{ bgcolor: "#f6f8fb", borderRadius: 2 }}
          />
          <IconButton
            color={showEmoji ? "primary" : "default"}
            onClick={() => setShowEmoji((show) => !show)}
            disabled={loading}
            sx={{ borderRadius: 2 }}
          >
            <EmojiEmotionsIcon />
          </IconButton>
          <IconButton
            color="primary"
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            sx={{ borderRadius: 2 }}
          >
            <SendIcon />
          </IconButton>

          {showEmoji && (
            <Box
              position="absolute"
              bottom={56}
              left={0}
              zIndex={10}
              sx={{ boxShadow: 3, borderRadius: 2, overflow: "hidden" }}
            >
              <EmojiPicker
                onEmojiClick={(emoji) =>
                  setInput((prev) => prev + emoji.emoji)
                }
                width={320}
                height={350}
                skinTonesDisabled
                searchDisabled
                previewConfig={{ showPreview: false }}
              />
            </Box>
          )}
        </Box>
      </Paper>
    </Layout>
  );
};

export default Chat;
