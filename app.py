from fastapi import FastAPI
from pydantic import BaseModel


class ChatRequest(BaseModel):
    session_id: int | None = None
    content: str


app = FastAPI(title="smart-silver-ai-gateway", version="0.1.0")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/chat")
def chat(req: ChatRequest):
    # TODO: replace with real DeepSeek proxy + tool-calling dispatcher
    return {
        "sessionId": req.session_id,
        "reply": f"[stub] 已收到：{req.content}",
        "model": "deepseek-chat"
    }
