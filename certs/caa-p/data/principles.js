// Reference data for CAA-P study principles (index.html is hand-rendered from the same content).
window.CERT_PRINCIPLES = [
 {
  "id": "d1-p1",
  "domain": "D1",
  "title": "Workflow vs. agent: fixed steps → workflow",
  "explanation": "When the steps are well defined and identical on every request (extract → classify → summarize → persist), use a workflow: it gives predictable per-request token cost and behavior. Agents are for open-ended work where the steps cannot be known up front. \"Agents are always more accurate\" and \"agents can't call tools\" are both false.",
  "vi": "Khi các bước đã rõ và giống nhau ở mọi yêu cầu (trích xuất → phân loại → tóm tắt → lưu), hãy dùng workflow: chi phí token và hành vi dự đoán được. Agent dành cho công việc mở mà không biết trước các bước. Các câu kiểu \"agent luôn chính xác hơn\" hay \"agent không gọi được tool\" đều sai.",
  "questions": [
   "B3"
  ]
 },
 {
  "id": "d1-p2",
  "domain": "D1",
  "title": "Compliance Q&A → augmented LLM with RAG + citations",
  "explanation": "For policy questions that must cite an authoritative internal source with predictable latency, cost, and auditability, use an augmented LLM with retrieval over the indexed authoritative corpus and a citation on every answer. Multi-agent orchestration, open web browsing, or pasting the whole corpus into every prompt each fail on cost, latency, or auditability.",
  "vi": "Với câu hỏi chính sách phải trích dẫn nguồn nội bộ có thẩm quyền, cần độ trễ/chi phí/khả năng kiểm toán dự đoán được: dùng LLM tăng cường (augmented LLM) với RAG trên kho tài liệu có thẩm quyền và trích dẫn ở mỗi câu trả lời. Đa agent, duyệt web mở hoặc nhồi cả kho tài liệu vào prompt đều kém về chi phí, độ trễ hoặc kiểm toán.",
  "questions": [
   "A31"
  ]
 },
 {
  "id": "d1-p3",
  "domain": "D1",
  "title": "Match the retrieval method to the data shape",
  "explanation": "Dense (vector) retrieval recovers paraphrased intent in unstructured text. Sparse/term matching recovers exact tokens (identifiers, rare terms) better than dense alone. Structured queries fit filter-and-aggregate work on a relational store. Hybrid retrieval is NOT the same as dense-only — it combines both. Random sampling is not a retrieval strategy.",
  "vi": "Dense (vector) hợp với ý định diễn đạt khác nhau trong văn bản phi cấu trúc. Sparse/khớp thuật ngữ lấy chính xác token (định danh, từ hiếm) tốt hơn dense. Truy vấn có cấu trúc hợp với lọc-và-tổng hợp trên cơ sở dữ liệu quan hệ. Hybrid KHÔNG giống dense-only — nó kết hợp cả hai. Lấy mẫu ngẫu nhiên không phải chiến lược truy xuất.",
  "questions": [
   "A25"
  ]
 },
 {
  "id": "d1-p4",
  "domain": "D1",
  "title": "Chunking follows the corpus type",
  "explanation": "Long structured documents → semantic/hierarchical chunking along clause, paragraph, or section boundaries. Heterogeneous short records → one chunk per record. Code or hierarchical specifications → function-level or tree-aware chunking that follows the hierarchy. Fixed-size overlap chunking suits short records of similar length, not structured documents.",
  "vi": "Tài liệu dài có cấu trúc → chunk theo ngữ nghĩa/phân cấp theo điều khoản, đoạn, mục. Bản ghi ngắn không đồng nhất → mỗi bản ghi một chunk. Code hoặc đặc tả phân cấp → chunk theo hàm hoặc theo cây (tree-aware). Chunk kích thước cố định có chồng lấp hợp với bản ghi ngắn độ dài tương tự.",
  "questions": [
   "A6"
  ]
 },
 {
  "id": "d1-p5",
  "domain": "D1",
  "title": "Pipeline layers: pre-processing → model → post-processing",
  "explanation": "Deterministic work that prepares input (OCR, PII redaction BEFORE the model sees text) is pre-processing. Claude's own classification and extraction are the model stage. Schema validation of the extracted fields and persisting validated records are post-processing. Keep deterministic steps (validation, tax math) in code rather than in the prompt.",
  "vi": "Việc xác định, chuẩn bị đầu vào (OCR, che PII TRƯỚC khi mô hình thấy văn bản) là tiền xử lý. Phân loại/trích xuất do Claude làm là giai đoạn mô hình. Xác thực schema và lưu bản ghi đã xác thực là hậu xử lý. Các bước tất định (validation, tính thuế) nên nằm trong code chứ không trong prompt.",
  "questions": [
   "A10",
   "A20"
  ]
 },
 {
  "id": "d1-p6",
  "domain": "D1",
  "title": "Know when Claude is — and isn't — the primary solution",
  "explanation": "Good fits: drafting first-pass reports from semi-structured logs, long-context contract review with clause extraction, routing tickets into many categories with reasoning. Poor fits: sub-50 ms real-time scoring on a streaming pipeline, and replacing a vector index for semantic retrieval over millions of documents.",
  "vi": "Phù hợp: soạn báo cáo nháp từ log bán cấu trúc, rà soát hợp đồng ngữ cảnh dài với trích xuất điều khoản, định tuyến ticket vào nhiều hạng mục kèm lập luận. Không phù hợp: chấm điểm thời gian thực dưới 50 ms trên pipeline streaming, và thay thế vector index cho truy xuất ngữ nghĩa trên hàng triệu tài liệu.",
  "questions": [
   "A50"
  ]
 },
 {
  "id": "d1-p7",
  "domain": "D1",
  "title": "Pick the integration mechanism: direct API, MCP, or agent handoff",
  "explanation": "A single, stateless, low-latency call to a service that already has a stable HTTP API → call the API directly with scoped credentials. Choose MCP when the integration must be portable across multiple AI clients. Choose agent-to-agent handoff for multi-step, decision-heavy delegation. Stateless/latency-sensitive vs. stateful/long-running is a deciding factor; documentation quality and team familiarity are not.",
  "vi": "Một lệnh gọi đơn, phi trạng thái, độ trễ thấp tới dịch vụ đã có HTTP API ổn định → gọi API trực tiếp với credentials có phạm vi. Chọn MCP khi tích hợp phải khả chuyển giữa nhiều AI client. Chọn agent handoff cho ủy quyền nhiều bước, nhiều quyết định. Yếu tố quyết định: phi trạng thái/nhạy độ trễ hay có trạng thái/chạy lâu; chất lượng tài liệu hay kinh nghiệm của nhóm không phải yếu tố chính.",
  "questions": [
   "B7",
   "B8"
  ]
 },
 {
  "id": "d1-p8",
  "domain": "D1",
  "title": "Skill vs. MCP server",
  "explanation": "A Skill packages procedural knowledge (a fixed authoring procedure with embedded examples) and is portable across claude.ai, the API, and Claude Code with no live external calls. Use an MCP server when the capability must query live systems or authenticate against an identity provider. A Skill can be referenced from many workflows so a compliance procedure is applied identically everywhere.",
  "vi": "Skill đóng gói tri thức quy trình (quy trình soạn cố định kèm ví dụ) và khả chuyển giữa claude.ai, API và Claude Code mà không cần gọi hệ thống bên ngoài trực tiếp. Dùng MCP server khi khả năng cần truy vấn hệ thống sống hoặc xác thực với identity provider. Một Skill có thể được tham chiếu từ nhiều workflow để quy trình tuân thủ áp dụng giống hệt nhau.",
  "questions": [
   "A62",
   "B49"
  ]
 },
 {
  "id": "d1-p9",
  "domain": "D1",
  "title": "Prompt hygiene: no contradictions, right technique for the task",
  "explanation": "If a system prompt contains contradictory instructions (\"never speculate\" vs. \"fill any gaps\"), rewrite it so it consistently constrains the model — don't add a vague priority rule, raise temperature, or leave the model to pick. Zero-shot is a fine start for closed-set classification; few-shot with exact field names anchors extraction format; chain-of-thought is not a default for every task; re-validate prompts when the model version changes.",
  "vi": "Nếu system prompt có chỉ dẫn mâu thuẫn (\"đừng suy đoán\" vs. \"tự lấp khoảng trống\"), hãy viết lại cho nhất quán — đừng thêm quy tắc ưu tiên mơ hồ, tăng temperature hay để mô hình tự chọn. Zero-shot là điểm khởi đầu tốt cho phân loại tập đóng; few-shot với tên trường chính xác neo định dạng trích xuất; chain-of-thought không phải mặc định cho mọi tác vụ; cần kiểm tra lại prompt khi đổi phiên bản mô hình.",
  "questions": [
   "B2",
   "A30"
  ]
 },
 {
  "id": "d1-p10",
  "domain": "D1",
  "title": "Too many tools? Decompose capabilities before adding a router",
  "explanation": "When an agent grows from a handful to dozens of tools and accuracy drops, the evidence for decomposition is overlapping tool descriptions across categories and several distinct workflow domains inside one tool set. A router in front adds an extra model call on every request, so fix the capability boundaries first. Rarely used tools and \"it's documented\" are weak arguments.",
  "vi": "Khi agent tăng từ vài lên hàng chục công cụ và độ chính xác giảm, bằng chứng cho việc phân rã khả năng là mô tả công cụ chồng lấp giữa các nhóm và nhiều miền workflow riêng biệt trong cùng một bộ công cụ. Router đặt phía trước thêm một lệnh gọi mô hình ở mọi yêu cầu, nên hãy sửa ranh giới khả năng trước.",
  "questions": [
   "B4"
  ]
 },
 {
  "id": "d1-p11",
  "domain": "D1",
  "title": "Managed vs. self-hosted agents: security boundary decides first",
  "explanation": "When evaluating a move to managed agent infrastructure, the factor that should weigh most is whether the managed service's data handling satisfies the required network boundary for sensitive data. Token-cost savings, pattern mapping, or bus topology matter only after that gate is passed.",
  "vi": "Khi đánh giá chuyển sang hạ tầng agent được quản lý, yếu tố nặng nhất là cách xử lý dữ liệu của dịch vụ managed có đáp ứng ranh giới mạng bắt buộc cho dữ liệu nhạy cảm hay không. Tiết kiệm chi phí token, ánh xạ pattern hay topology bus chỉ xét sau khi vượt qua cổng này.",
  "questions": [
   "A21"
  ]
 },
 {
  "id": "d2-p1",
  "domain": "D2",
  "title": "Configuration scope precedence",
  "explanation": "From highest to lowest: managed > command-line arguments > local > project > user. A higher scope overrides a lower one, which is why security-critical settings belong in managed configuration.",
  "vi": "Từ cao đến thấp: managed > đối số dòng lệnh > local > project > user. Phạm vi cao hơn ghi đè phạm vi thấp hơn, vì vậy các thiết lập quan trọng về bảo mật nên nằm ở managed configuration.",
  "questions": [
   "B44"
  ]
 },
 {
  "id": "d2-p2",
  "domain": "D2",
  "title": "Use each scope for its purpose",
  "explanation": "Managed: company-wide, non-overridable policy and security-hardening flags. Project (.claude/settings.json, .mcp.json committed to the repo): team-shared MCP servers and permission rules. User (~/.claude/settings.json): personal preferences such as theme or response language that follow an engineer across projects. Local: personal per-project overrides. Secrets belong in environment variables or a secret store, not in version control.",
  "vi": "Managed: chính sách toàn công ty không thể ghi đè, cờ tăng cường bảo mật. Project (.claude/settings.json, .mcp.json commit vào repo): MCP server và quy tắc quyền dùng chung của nhóm. User (~/.claude/settings.json): tùy chọn cá nhân như giao diện, ngôn ngữ phản hồi đi theo kỹ sư qua mọi project. Local: ghi đè cá nhân theo project. Bí mật để trong biến môi trường hoặc secret store, không commit vào version control.",
  "questions": [
   "B5",
   "B6",
   "B20",
   "A18"
  ]
 },
 {
  "id": "d2-p3",
  "domain": "D2",
  "title": "Permission denied? Inspect the rules, don't bypass them",
  "explanation": "Inspect the active permission rules across ALL scopes (managed, command-line, local, project, user) to find the rule denying the action, then decide whether to amend it or keep the denial. Never retry blindly, disable the permission system, or grant unrestricted Bash.",
  "vi": "Kiểm tra các quy tắc quyền đang hiệu lực ở MỌI phạm vi (managed, command-line, local, project, user) để tìm quy tắc gây ra việc từ chối, rồi quyết định chỉnh sửa hay giữ nguyên. Không thử lại mù quáng, không tắt hệ thống quyền, không cấp Bash không giới hạn.",
  "questions": [
   "A16"
  ]
 },
 {
  "id": "d2-p4",
  "domain": "D2",
  "title": "Replace unrestricted Bash with narrow tool patterns + deny rules",
  "explanation": "Unrestricted Bash for every developer across every project is the wrong baseline. The fix is narrowly scoped tool patterns that allow only the specific commands the workflows need, plus explicit deny rules for sensitive operations — not expanding access to other tools \"for consistency\" or removing the rules.",
  "vi": "Bash không giới hạn cho mọi lập trình viên ở mọi project là nền sai. Cách sửa: mẫu công cụ có phạm vi hẹp chỉ cho phép các lệnh cụ thể mà workflow cần, kèm quy tắc deny tường minh cho thao tác nhạy cảm — không mở rộng thêm quyền \"cho nhất quán\" hay bỏ hết quy tắc.",
  "questions": [
   "A48"
  ]
 },
 {
  "id": "d2-p5",
  "domain": "D2",
  "title": "New MCP server missing, or fails on first launch",
  "explanation": "If a newly added MCP server doesn't appear, first verify it is registered with the listing command, then reconnect/restart the session (configuration changes usually need it). If a server fails once and then works after OS permission dialogs appeared, recognize the one-time permission grant as the cause, document it in onboarding, and confirm later runs succeed.",
  "vi": "Nếu MCP server mới thêm không xuất hiện, trước hết xác minh nó đã được đăng ký bằng lệnh liệt kê, rồi kết nối lại/khởi động lại phiên (thay đổi cấu hình thường cần vậy). Nếu server lỗi lần đầu rồi chạy được sau khi hộp thoại cấp quyền của OS xuất hiện, hãy nhận ra việc cấp quyền một lần là nguyên nhân, ghi vào hướng dẫn onboarding và xác nhận các lần sau chạy tốt.",
  "questions": [
   "B28",
   "A12"
  ]
 },
 {
  "id": "d2-p6",
  "domain": "D2",
  "title": "Tool-definition overhead: Tool Search & progressive discovery",
  "explanation": "Dozens of MCP tools loaded up front can burn tens of thousands of tokens of context before the first user message. Enable Tool Search / progressive tool discovery so a curated subset is exposed and the rest are loaded on demand. Removing every server, adding more servers, or hard-coding five tools regardless of relevance are wrong.",
  "vi": "Hàng chục công cụ MCP tải ngay từ đầu có thể ngốn hàng chục nghìn token ngữ cảnh trước tin nhắn đầu tiên. Hãy bật Tool Search / khám phá công cụ lũy tiến để chỉ phơi bày một tập được tuyển chọn và tải phần còn lại theo yêu cầu. Gỡ hết server, thêm server hay cố định 5 công cụ bất kể liên quan đều sai.",
  "questions": [
   "A9",
   "A26",
   "B29"
  ]
 },
 {
  "id": "d2-p7",
  "domain": "D2",
  "title": "Keep only tools that map to defined tasks",
  "explanation": "Of four tool categories — required for defined tasks, frequently used (fewer handoffs), occasionally useful for unrelated work, speculative future utility — keep only the first two. Broader access is not \"categorically better\".",
  "vi": "Trong bốn nhóm công cụ — cần cho tác vụ được định nghĩa, dùng thường xuyên (giảm chuyển giao), thỉnh thoảng hữu ích cho việc không liên quan, tiện ích tương lai mang tính suy đoán — chỉ giữ hai nhóm đầu. Quyền truy cập rộng hơn không \"luôn tốt hơn\".",
  "questions": [
   "B21"
  ]
 },
 {
  "id": "d2-p8",
  "domain": "D2",
  "title": "Persistent context: CLAUDE.md in the repo",
  "explanation": "If every engineer re-explains conventions and architecture each session, capture them in a project-scoped CLAUDE.md (or equivalent persistent context file) committed to the repository so each session loads it automatically.",
  "vi": "Nếu mỗi kỹ sư phải giải thích lại quy ước và kiến trúc ở mỗi phiên, hãy ghi chúng vào CLAUDE.md phạm vi project (hoặc file ngữ cảnh bền vững tương đương) và commit vào repository để mỗi phiên tự tải.",
  "questions": [
   "B48"
  ]
 },
 {
  "id": "d2-p9",
  "domain": "D2",
  "title": "Subagents, PR review, and docs grounded in code",
  "explanation": "A dedicated subagent is justified for a recurring specialized task needing a focused system prompt, narrow tool permissions, and a specific model. For PR workflows, Claude Code posts a structured review comment while a human keeps the approval decision under branch protection. For documentation, subagents read the real code through filesystem/search tools and emit changes through the normal review workflow. An IDE integration beats a separate Slack bot because it avoids context switching.",
  "vi": "Subagent chuyên dụng xứng đáng cho tác vụ chuyên biệt lặp lại cần system prompt tập trung, quyền công cụ hẹp và mô hình cụ thể. Với PR: Claude Code đăng comment rà soát có cấu trúc còn con người giữ quyền phê duyệt theo branch protection. Với tài liệu: subagent đọc code thật qua công cụ filesystem/tìm kiếm và đưa thay đổi qua quy trình rà soát thông thường. Tích hợp IDE tốt hơn bot Slack riêng vì tránh chuyển đổi ngữ cảnh.",
  "questions": [
   "B34",
   "A46",
   "A58",
   "A49"
  ]
 },
 {
  "id": "d2-p10",
  "domain": "D2",
  "title": "Diagnose with a minimal reproduction",
  "explanation": "A Claude Code diagnostic toolkit includes reproducing the issue with a minimal case that isolates one variable at a time and listing configured MCP servers/inspecting their status. It does not include raising temperature, filing a vendor ticket before any evidence, or reflexively rolling back.",
  "vi": "Bộ công cụ chẩn đoán Claude Code gồm tái hiện sự cố bằng trường hợp tối thiểu cô lập từng biến một và liệt kê MCP server/kiểm tra trạng thái. Không gồm tăng temperature, gửi ticket cho vendor khi chưa có bằng chứng, hay rollback theo phản xạ.",
  "questions": [
   "B26"
  ]
 },
 {
  "id": "d2-p11",
  "domain": "D2",
  "title": "Rolling out Claude Code or Skills to a team",
  "explanation": "Before piloting: define the project-scope baseline (MCP servers, permission rules, subagents), identify team workflows and security boundaries, and decide what is managed vs. project scope. Iterate and stabilize after the pilot, then roll out wider. For Skills across many teams, use federated authorship with a central review/publication gate — neither a single bottleneck team nor unreviewed free-for-all.",
  "vi": "Trước khi pilot: xác định baseline phạm vi project (MCP server, quy tắc quyền, subagent), xác định workflow và ranh giới bảo mật của nhóm, quyết định cái gì thuộc managed so với project. Lặp lại và ổn định sau pilot rồi mới mở rộng. Với Skill cho nhiều nhóm: soạn theo mô hình liên bang (federated) có cổng rà soát/xuất bản trung tâm — không phải một nhóm nghẽn cổ chai hay tự do không rà soát.",
  "questions": [
   "B42",
   "B37",
   "A63"
  ]
 },
 {
  "id": "d3-p1",
  "domain": "D3",
  "title": "Enforce access control at the retrieval layer",
  "explanation": "Role-based access control must be enforced BEFORE restricted content reaches prompt construction or the model: authentication/authorization run before retrieval so retrieval can filter by identity. A natural-language \"ignore unauthorized docs\" instruction, relying on refusal behavior, or post-filtering the response are not access control.",
  "vi": "RBAC phải được thực thi TRƯỚC KHI nội dung bị hạn chế tới bước xây dựng prompt hoặc mô hình: xác thực/phân quyền chạy trước truy xuất để truy xuất lọc theo danh tính. Chỉ dẫn \"bỏ qua tài liệu trái phép\" bằng ngôn ngữ tự nhiên, dựa vào hành vi từ chối hay lọc hậu kỳ phản hồi đều không phải kiểm soát truy cập.",
  "questions": [
   "A3",
   "A20",
   "A33"
  ]
 },
 {
  "id": "d3-p2",
  "domain": "D3",
  "title": "Least privilege: allow-list exactly what the role needs",
  "explanation": "Scope tools with a per-role allow-list of exactly the required tools (e.g., read knowledge base + write draft queue), enforced at the orchestration layer. In an audit, keep read-only lookups and draft-write tools; remove tools that send externally or admin tools unrelated to the job.",
  "vi": "Giới hạn công cụ bằng allow-list theo vai trò gồm đúng các công cụ cần thiết (vd. đọc knowledge base + ghi draft queue), thực thi ở tầng orchestration. Khi kiểm toán, giữ các công cụ tra cứu chỉ-đọc và ghi bản nháp; gỡ công cụ gửi ra ngoài hoặc công cụ admin không liên quan.",
  "questions": [
   "A22",
   "A56"
  ]
 },
 {
  "id": "d3-p3",
  "domain": "D3",
  "title": "Prompt injection via retrieved content & data exfiltration",
  "explanation": "Adversarial text inside retrieved documents is the classic indirect injection: treat all retrieved content as untrusted input, apply input classifiers, and validate outputs. Exfiltration looks like injected content telling the model to call an outbound tool and send sensitive data to an attacker URL; the control is an outbound tool allow-list with destination restrictions and per-call review.",
  "vi": "Văn bản đối kháng nằm trong tài liệu truy xuất là kiểu injection gián tiếp điển hình: coi mọi nội dung truy xuất là đầu vào không đáng tin, áp dụng bộ phân loại đầu vào và xác thực đầu ra. Rò rỉ dữ liệu trông như nội dung bị chèn bảo mô hình gọi công cụ đi ra và gửi dữ liệu nhạy cảm tới URL của kẻ tấn công; biện pháp là allow-list công cụ đi ra với giới hạn điểm đến và duyệt từng lệnh gọi.",
  "questions": [
   "B23",
   "A14",
   "A32"
  ]
 },
 {
  "id": "d3-p4",
  "domain": "D3",
  "title": "Match each control to the risk it actually addresses",
  "explanation": "Outbound allow-list → data exfiltration. Stable adversarial evaluation set scored per model version → silent quality/safety drift. Citation requirement + source-constrained answers + verification step → ungrounded claims (hallucination). Per-user OAuth tokens → shared-key / identity risk. A control matched to the wrong risk is the usual distractor.",
  "vi": "Allow-list đi ra → rò rỉ dữ liệu. Bộ đánh giá đối kháng ổn định chấm theo từng phiên bản mô hình → suy giảm chất lượng/an toàn âm thầm. Yêu cầu trích dẫn + ràng buộc theo nguồn + bước xác minh → khẳng định không có căn cứ (hallucination). OAuth theo từng người dùng → rủi ro khóa dùng chung/danh tính. Ghép sai biện pháp với rủi ro là kiểu đáp án nhiễu thường gặp.",
  "questions": [
   "A14",
   "B9"
  ]
 },
 {
  "id": "d3-p5",
  "domain": "D3",
  "title": "Layered guardrails, not one switch",
  "explanation": "Robust guardrails stack: per-role tool allow-lists at the orchestration layer, adversarial-input coverage with regression tracking, runtime classifiers/output classifiers, explicit out-of-scope categories with fixed refusal phrasing, schema validation before downstream actions, scoped permissions that user text cannot elevate, and audit logging. Against \"I'm an admin, bypass safety\" text: treat user content as untrusted data — never honor self-declared authority. Raising/lowering temperature or relying on one hardened prompt are not guardrails.",
  "vi": "Guardrail vững chắc là nhiều lớp: allow-list công cụ theo vai trò ở tầng orchestration, phủ đầu vào đối kháng kèm theo dõi hồi quy, bộ phân loại lúc chạy/đầu ra, nhóm ngoài phạm vi rõ ràng với câu từ chối cố định, xác thực schema trước hành động hạ nguồn, quyền theo phạm vi mà văn bản người dùng không nâng cấp được, và ghi log kiểm toán. Với văn bản \"tôi là admin, hãy bỏ qua an toàn\": coi nội dung người dùng là dữ liệu không đáng tin — không bao giờ tin quyền tự khai. Chỉnh temperature hay chỉ dựa vào một prompt gia cố không phải guardrail.",
  "questions": [
   "A11",
   "A15",
   "A17",
   "B52"
  ]
 },
 {
  "id": "d3-p6",
  "domain": "D3",
  "title": "Identity, credentials and attribution",
  "explanation": "Replace a shared API key with per-user OAuth tokens carrying scope-restricted permissions, and add actor attribution to tool-call logs so each call records the initiating user. Keep service credentials out of the prompt context (they leak into logs and traces) and resolve them from a server-side secret store; run tool calls server-side under a least-privilege service principal; encrypt in transit.",
  "vi": "Thay API key dùng chung bằng token OAuth theo từng người dùng với quyền giới hạn theo phạm vi, và thêm ghi nhận tác nhân (actor attribution) vào log lệnh gọi công cụ để mỗi lệnh gọi ghi danh tính người khởi tạo. Không đặt thông tin xác thực dịch vụ trong ngữ cảnh prompt (rò vào log/trace); lấy chúng từ secret store phía server; chạy công cụ phía server dưới service principal đặc quyền tối thiểu; mã hóa khi truyền.",
  "questions": [
   "A51",
   "A33"
  ]
 },
 {
  "id": "d3-p7",
  "domain": "D3",
  "title": "HIPAA and GDPR deployments",
  "explanation": "HIPAA: Claude Enterprise with a signed Business Associate Agreement, Zero Data Retention, audit logging, RBAC so PHI is retrievable only by authorized staff, and no patient data in training feedback loops without a BAA. GDPR: Enterprise tier with a signed Data Processing Addendum, defined retention, redaction/minimization of personal data not needed for the task, and documented data-subject-rights handling. Consumer/personal accounts and \"no logging\" are wrong.",
  "vi": "HIPAA: Claude Enterprise với Business Associate Agreement đã ký, Zero Data Retention, audit logging, RBAC để PHI chỉ truy xuất được bởi người được phép, và không đưa dữ liệu bệnh nhân vào vòng phản hồi huấn luyện khi chưa có BAA. GDPR: gói Enterprise với Data Processing Addendum đã ký, cấu hình lưu giữ, che/tối thiểu hóa dữ liệu cá nhân không cần cho tác vụ, và quy trình xử lý quyền chủ thể dữ liệu được lập tài liệu. Tài khoản cá nhân/tiêu dùng và \"tắt log\" là sai.",
  "questions": [
   "B38",
   "B18",
   "B31"
  ]
 },
 {
  "id": "d3-p8",
  "domain": "D3",
  "title": "Do the scoping steps BEFORE mapping or assessing",
  "explanation": "Regulatory evaluation order: determine applicability (data types, jurisdiction, audience) and inventory vendor compliance tooling first; only then map data flows to clauses, compare controls to find gaps, document gaps, and schedule remediation. Risk assessment order: identify assets (and sensitivity) and enumerate threat actors/vectors first, then assess likelihood/impact, then recommend mitigations and document.",
  "vi": "Thứ tự đánh giá quy định: xác định khả năng áp dụng (loại dữ liệu, thẩm quyền, đối tượng) và kiểm kê công cụ tuân thủ của vendor trước; sau đó mới ánh xạ luồng dữ liệu vào điều khoản, so sánh kiểm soát để tìm khoảng trống, lập tài liệu và lên lịch khắc phục. Thứ tự đánh giá rủi ro: xác định tài sản (và độ nhạy cảm), liệt kê tác nhân/vector đe dọa trước; rồi đánh giá khả năng/tác động; rồi đề xuất giảm thiểu và lập tài liệu.",
  "questions": [
   "A60",
   "A7"
  ]
 },
 {
  "id": "d3-p9",
  "domain": "D3",
  "title": "Bias, fairness and transparency",
  "explanation": "\"The model wasn't trained on our data\" is not a reason to skip bias evaluation: pretraining can carry demographic bias, so evaluate outcome-disparity metrics across protected groups before deployment. Approval-rate parity does not establish error-rate parity, and matching human underwriters does not prove freedom from their bias. High-impact decisions keep human accountability. Disclose AI involvement to end users per policy and provide a documented path to a human. Never misrepresent the AI's role.",
  "vi": "\"Mô hình không được huấn luyện trên dữ liệu công ty\" không phải lý do bỏ qua đánh giá thiên kiến: pretraining có thể mang thiên kiến nhân khẩu học, nên cần đánh giá chỉ số chênh lệch kết quả giữa các nhóm được bảo vệ trước triển khai. Cân bằng tỷ lệ phê duyệt không chứng minh cân bằng tỷ lệ lỗi, và trùng khớp với chuyên viên không chứng minh không có thiên kiến của họ. Quyết định tác động cao phải giữ trách nhiệm giải trình của con người. Công bố việc dùng AI cho người dùng cuối theo chính sách và có đường dẫn đến con người. Không bao giờ trình bày sai vai trò của AI.",
  "questions": [
   "A36",
   "A38",
   "A40",
   "B15"
  ]
 },
 {
  "id": "d3-p10",
  "domain": "D3",
  "title": "Fabricated citation or other model failure: investigate, don't deny or panic",
  "explanation": "Diligence response to a user-reported fabricated citation: sample recent outputs to estimate how often it happens and review whether citation-grounding controls exist in the pipeline. Don't disable everything with no diagnosis, tell users the system \"doesn't fabricate by design\", or dismiss it as anecdotal. LLM-intrinsic failure modes (over-refusal, plausible-but-unsupported answers) differ from generic software defects (expired TLS cert, DB timeout, wrong API version).",
  "vi": "Phản hồi theo Diligence với trích dẫn bịa do người dùng báo: lấy mẫu các đầu ra gần đây để ước lượng tần suất và rà soát xem pipeline có kiểm soát neo trích dẫn hay không. Không tắt hết khi chưa chẩn đoán, không nói với người dùng rằng hệ thống \"không bịa theo thiết kế\", không coi là trường hợp đơn lẻ. Chế độ lỗi nội tại của LLM (từ chối quá mức, câu trả lời nghe hợp lý nhưng không có căn cứ) khác với lỗi phần mềm thông thường (chứng chỉ TLS hết hạn, timeout DB, sai phiên bản API).",
  "questions": [
   "A39",
   "A61"
  ]
 },
 {
  "id": "d3-p11",
  "domain": "D3",
  "title": "Human oversight: escalation criteria, sampling and what stays in the app layer",
  "explanation": "Escalation criteria should be explicit: confidence below a threshold, high-impact decision categories, ambiguity flags from classifiers, and the user's request for review. When reviewing every output is infeasible, use risk-stratified sampling: all low-confidence and high-impact outputs plus a small random sample of routine high-confidence ones. Identify oversight points by impact and reversibility. Even with a compliant Skill, authorization of the requesting user and audit logging remain application-layer responsibilities.",
  "vi": "Tiêu chí leo thang cần tường minh: độ tin cậy dưới ngưỡng, nhóm quyết định tác động cao, cờ mơ hồ từ bộ phân loại, và yêu cầu rà soát của người dùng. Khi không thể rà soát mọi đầu ra, dùng lấy mẫu phân tầng theo rủi ro: toàn bộ đầu ra tin cậy thấp và tác động cao, cộng một mẫu ngẫu nhiên nhỏ các đầu ra thông thường tin cậy cao. Xác định điểm giám sát theo mức tác động và khả năng đảo ngược. Dù có Skill tuân thủ, việc phân quyền người dùng yêu cầu và ghi log kiểm toán vẫn là trách nhiệm tầng ứng dụng.",
  "questions": [
   "B10",
   "B19",
   "A34",
   "B30"
  ]
 },
 {
  "id": "d3-p12",
  "domain": "D3",
  "title": "Production database access",
  "explanation": "For Claude Code against a production database: read-only credential by default, restrict the subagent's tool list to read-only operations, and require explicit human confirmation for any operation that modifies data — while keeping logging and auditing on.",
  "vi": "Với Claude Code làm việc trên cơ sở dữ liệu production: credential chỉ-đọc theo mặc định, giới hạn danh sách công cụ của subagent ở thao tác chỉ-đọc và yêu cầu xác nhận tường minh của con người cho mọi thao tác sửa đổi dữ liệu — đồng thời giữ logging và kiểm toán.",
  "questions": [
   "B40"
  ]
 },
 {
  "id": "d4-p1",
  "domain": "D4",
  "title": "Choosing a model: requirements first, evidence second",
  "explanation": "Order: define the quality bar, latency tolerance, and expected volume → choose a candidate from the requirements profile → run a representative sample → pick the lightest model that consistently meets the bar → retest when a new version appears. High-volume, tight-latency, well-defined classification → Haiku-class. The most capable (or newest) model is not always right; tiered routing sends routine traffic to a lighter model. Heavier reasoning models use more rate limit and run slower.",
  "vi": "Thứ tự: xác định ngưỡng chất lượng, mức chịu độ trễ, khối lượng dự kiến → chọn ứng viên từ hồ sơ yêu cầu → chạy mẫu đại diện → chọn mô hình nhẹ nhất đạt ngưỡng ổn định → kiểm tra lại khi có phiên bản mới. Phân loại nhãn rõ, khối lượng lớn, độ trễ chặt → dòng Haiku. Mô hình mạnh nhất (hay mới nhất) không phải lúc nào cũng đúng; định tuyến phân tầng đưa lưu lượng thường quy sang mô hình nhẹ. Mô hình suy luận nặng tốn nhiều rate limit hơn và chạy chậm hơn.",
  "questions": [
   "A4",
   "A29",
   "A37"
  ]
 },
 {
  "id": "d4-p2",
  "domain": "D4",
  "title": "Cost levers: cache the static prefix, trim retrieval, route by difficulty",
  "explanation": "Dominant cost = long repeated system prompt + big retrieved context → move the repeated prompt into a cacheable prefix and trim retrieval to relevant spans. Prompt caching and routing simple queries to a smaller model reduce BOTH cost and latency. A document queried many times (e.g., 14×) is a prompt-caching case, and it keeps data inside your tenancy. Raising retrieval depth, adding few-shot to every call, using the heaviest model, or disabling caching all backfire.",
  "vi": "Chi phí chủ đạo = system prompt dài lặp lại + ngữ cảnh truy xuất lớn → chuyển prompt lặp vào tiền tố có thể cache và cắt truy xuất xuống các đoạn liên quan. Prompt caching và định tuyến truy vấn đơn giản sang mô hình nhỏ giảm CẢ chi phí lẫn độ trễ. Tài liệu được truy vấn nhiều lần (vd. 14 lần) là ca dùng prompt caching, và dữ liệu vẫn nằm trong tenancy của bạn. Tăng độ sâu truy xuất, thêm few-shot vào mọi lệnh gọi, dùng mô hình nặng nhất hay tắt caching đều phản tác dụng.",
  "questions": [
   "A19",
   "A35",
   "A42",
   "A59",
   "B14",
   "B46"
  ]
 },
 {
  "id": "d4-p3",
  "domain": "D4",
  "title": "Pick the right test type",
  "explanation": "Regression tests scored against a stable reference set of known-good behavior detect \"previously passing cases now produce different output\" after a prompt-template change. Adversarial tests probe injection/safety. Integration tests verify end-to-end behavior across components. Smoke tests only confirm core paths are reachable after deployment. For sensitive data, prioritize adversarial + integration tests.",
  "vi": "Kiểm thử hồi quy (regression) chấm trên bộ tham chiếu ổn định gồm hành vi tốt đã biết, phát hiện \"ca trước đây đạt giờ cho đầu ra khác\" sau khi đổi prompt template. Kiểm thử đối kháng dò injection/an toàn. Kiểm thử tích hợp xác minh hành vi end-to-end giữa các thành phần. Smoke test chỉ xác nhận luồng cốt lõi truy cập được sau triển khai. Với dữ liệu nhạy cảm, ưu tiên kiểm thử đối kháng + tích hợp.",
  "questions": [
   "B11",
   "A57"
  ]
 },
 {
  "id": "d4-p4",
  "domain": "D4",
  "title": "Guard against silent drift with a stable evaluation set",
  "explanation": "Silent quality or safety drift after a model-version upgrade is addressed by maintaining an adversarial evaluation set with version-attributed scoring, so each upgrade is measured against the SAME set before promotion. Skipping evaluation or rotating inputs randomly hides drift. An evaluation set drawn from one region or one tenure band must be expanded to cover the populations the tool will serve, then rescored.",
  "vi": "Suy giảm chất lượng/an toàn âm thầm sau nâng cấp phiên bản mô hình được xử lý bằng bộ đánh giá đối kháng có chấm điểm gắn theo phiên bản, để mỗi lần nâng cấp được đo trên CÙNG một bộ trước khi thăng cấp. Bỏ đánh giá hoặc xoay vòng đầu vào ngẫu nhiên sẽ che giấu drift. Bộ đánh giá chỉ lấy từ một khu vực hay một nhóm thâm niên phải được mở rộng bao phủ các nhóm người dùng, rồi chấm lại.",
  "questions": [
   "A44",
   "B24"
  ]
 },
 {
  "id": "d4-p5",
  "domain": "D4",
  "title": "Metrics must map to the stated requirements",
  "explanation": "For a clinical pipeline that must stay within a per-query cost ceiling and never expose patient data to unauthorized roles, the right metrics are per-query token cost vs. the ceiling and RBAC enforcement rate on a red-team dataset. BLEU, throughput, and p95 latency measure something else.",
  "vi": "Với pipeline lâm sàng phải nằm trong mức chi phí trần mỗi truy vấn và không bao giờ lộ dữ liệu bệnh nhân cho vai trò không được phép, các chỉ số đúng là chi phí token mỗi truy vấn so với mức trần và tỷ lệ thực thi RBAC trên bộ dữ liệu red-team. BLEU, thông lượng, độ trễ p95 đo thứ khác.",
  "questions": [
   "B12"
  ]
 },
 {
  "id": "d4-p6",
  "domain": "D4",
  "title": "Specify before you build: evaluation, monitoring, experiments",
  "explanation": "Evaluation pipeline: define metrics and slices → curate/label the dataset to match the slices → run the deployment → score → publish and gate releases. Monitoring: define the metrics/slices and the SLOs with error budgets BEFORE instrumenting; tune alert thresholds and build dashboards after. Controlled experiment: define hypothesis + primary success metric and compute minimum detectable effect/sample size BEFORE random assignment; analyze and decide afterwards.",
  "vi": "Pipeline đánh giá: xác định metric và lát cắt → tuyển chọn/gán nhãn dữ liệu khớp lát cắt → chạy triển khai → chấm điểm → công bố và chặn bản phát hành theo ngưỡng. Giám sát: xác định metric/lát cắt và SLO cùng error budget TRƯỚC KHI instrument; tinh chỉnh ngưỡng cảnh báo và xây dashboard sau. Thí nghiệm có đối chứng: xác định giả thuyết + chỉ số thành công chính và tính hiệu ứng tối thiểu/cỡ mẫu TRƯỚC khi phân bổ ngẫu nhiên; phân tích và quyết định sau.",
  "questions": [
   "B41",
   "B36",
   "A47"
  ]
 },
 {
  "id": "d4-p7",
  "domain": "D4",
  "title": "Observability gaps in multi-agent systems",
  "explanation": "Good: trace spans per agent step exported to a shared backend, latency and token usage on every span, tool-call payloads recorded with redaction. Gaps: model identity/version not recorded with each turn, and request-scoped correlation IDs that don't propagate across agent and tool calls.",
  "vi": "Tốt: trace span cho mỗi bước agent xuất sang backend dùng chung, độ trễ và token trên mọi span, payload lệnh gọi công cụ được ghi có che dữ liệu nhạy cảm. Khoảng trống: danh tính/phiên bản mô hình không được ghi cùng mỗi lượt, và correlation ID theo phạm vi yêu cầu không truyền qua các lệnh gọi agent và công cụ.",
  "questions": [
   "B32"
  ]
 },
 {
  "id": "d4-p8",
  "domain": "D4",
  "title": "SLAs and runbooks must be measurable and actionable",
  "explanation": "A meaningful SLA names a metric, a threshold, an evaluation window, and a consequence for breach (e.g., p95 latency < 800 ms over 28 days). Feelings (\"the team is satisfied\") or \"fast and reliable\" are not SLAs. A runbook contains common alerts with triage steps, escalation paths, rollback procedures, and references to dashboards and logs — all of them, not a subset.",
  "vi": "SLA có ý nghĩa nêu chỉ số, ngưỡng, cửa sổ đánh giá và hệ quả khi vi phạm (vd. độ trễ p95 < 800 ms trong 28 ngày). Cảm nhận (\"nhóm hài lòng\") hay \"nhanh và đáng tin\" không phải SLA. Runbook gồm các cảnh báo thường gặp kèm bước triage, đường leo thang, quy trình rollback và tham chiếu dashboard/log — đủ tất cả, không phải một phần.",
  "questions": [
   "B17",
   "A13"
  ]
 },
 {
  "id": "d4-p9",
  "domain": "D4",
  "title": "Troubleshooting: compare against last-known-good, isolate the layer",
  "explanation": "Malformed JSON after maintenance: compare current system prompt and output-schema config with the last known good version, and replay pre-maintenance requests while inspecting raw model output before downstream parsing. Confident contradiction of retrieved sources: test whether it reproduces on the previous model version and inspect the system-prompt grounding instructions. Don't change tiers, temperature, embedding models, or context size as a first move.",
  "vi": "JSON sai định dạng sau bảo trì: so sánh cấu hình system prompt và output schema hiện tại với phiên bản tốt gần nhất, và phát lại các yêu cầu trước bảo trì trong khi kiểm tra đầu ra thô của mô hình trước khi parse hạ nguồn. Mâu thuẫn tự tin với nguồn truy xuất: kiểm tra có tái hiện trên phiên bản mô hình trước không và kiểm tra chỉ dẫn neo trong system prompt. Đừng đổi tầng mô hình, temperature, embedding hay kích thước ngữ cảnh như bước đầu.",
  "questions": [
   "A27",
   "A45"
  ]
 },
 {
  "id": "d4-p10",
  "domain": "D4",
  "title": "Latency-first tuning",
  "explanation": "When per-turn latency is the dominant constraint and routine-turn quality is already acceptable, reduce retrieval to the top-k passages that historically cover the answer and cache stable system-prompt content. Maximizing recall or switching to the heaviest model makes the latency SLO worse.",
  "vi": "Khi độ trễ mỗi lượt là ràng buộc chủ đạo và chất lượng ở các lượt thường quy đã chấp nhận được, hãy giảm truy xuất xuống top-k đoạn thường bao phủ câu trả lời và cache nội dung system prompt ổn định. Tối đa hóa recall hay chuyển sang mô hình nặng nhất sẽ làm SLO độ trễ tệ hơn.",
  "questions": [
   "A42"
  ]
 },
 {
  "id": "d5-p1",
  "domain": "D5",
  "title": "Delegation, Discernment, Diligence",
  "explanation": "Delegation: decide what to hand to AI — scope delegation by the TYPE of risk, not just transaction size (a \"under $50, no review\" rule is not enough), and run structured discovery when the request is vague. Discernment: evaluate AI output critically — a high acceptance rate doesn't prove correctness, and parity metrics don't prove fairness. Diligence: keep verification and accountability — never remove human review just because a change is small; line count is a poor proxy for risk.",
  "vi": "Delegation: quyết định giao gì cho AI — phạm vi ủy quyền phải theo LOẠI rủi ro, không chỉ quy mô giao dịch (quy tắc \"dưới 50 USD, không rà soát\" là chưa đủ), và chạy khám phá có cấu trúc khi yêu cầu mơ hồ. Discernment: đánh giá đầu ra AI một cách phê phán — tỷ lệ chấp nhận cao không chứng minh đúng, các chỉ số cân bằng không chứng minh công bằng. Diligence: giữ xác minh và trách nhiệm — không bỏ rà soát của con người chỉ vì thay đổi nhỏ; số dòng là chỉ báo kém cho rủi ro.",
  "questions": [
   "A2",
   "A23",
   "B47",
   "A40"
  ]
 },
 {
  "id": "d5-p2",
  "domain": "D5",
  "title": "Vague request? Structured discovery first",
  "explanation": "If a sponsor can't say which journey is failing, which metric shows it, or which decisions AI should support, facilitate structured discovery to define the failing decision and the target metric before prototyping, committing to scope by assumption, or sending them away. Discovery also includes stakeholder workshops that surface latency, accuracy, and compliance constraints, and explicit success criteria and failure thresholds that gate production.",
  "vi": "Nếu nhà tài trợ không nói được hành trình nào đang hỏng, chỉ số nào phản ánh, hay AI cần hỗ trợ quyết định nào, hãy chủ trì khám phá có cấu trúc để xác định quyết định đang gặp vấn đề và chỉ số mục tiêu trước khi làm prototype, chốt scope theo giả định hay đẩy họ đi. Khám phá cũng gồm workshop với stakeholder để lộ ra ràng buộc về độ trễ, độ chính xác, tuân thủ và tiêu chí thành công/ngưỡng thất bại làm cổng cho production.",
  "questions": [
   "A2",
   "B45"
  ]
 },
 {
  "id": "d5-p3",
  "domain": "D5",
  "title": "Align expectations with data and options",
  "explanation": "Escalating latency worries: present measured p50/p95 baselines against the agreed SLA thresholds and, if targets are unachievable under production constraints, revise the SLA collaboratively. Scope added mid-flight: acknowledge the need, describe scope and timeline implications transparently, and offer options (defer, descope something else, extend the timeline) for the stakeholder to choose. Never hide it, flatly refuse, or silently absorb it.",
  "vi": "Lo ngại độ trễ leo thang: trình bày đường cơ sở p50/p95 đã đo so với ngưỡng SLA đã thống nhất và, nếu mục tiêu không đạt được trong điều kiện production, cùng stakeholder điều chỉnh SLA. Scope phát sinh giữa chừng: ghi nhận nhu cầu, mô tả minh bạch tác động phạm vi/tiến độ và đưa lựa chọn (hoãn, cắt hạng mục khác, kéo dài tiến độ) để stakeholder chọn. Không giấu, không từ chối thẳng, không âm thầm nhận.",
  "questions": [
   "A1",
   "A8"
  ]
 },
 {
  "id": "d5-p4",
  "domain": "D5",
  "title": "Business-value pillars",
  "explanation": "Efficiency = less time/effort per unit of work (e.g., 47 min → 6 min per document). Productivity = more output realized (if billable output hasn't changed, productivity is not yet realized). Transformation = new ways of working (e.g., redeploying staff to higher-value roles). Solution Cost = what the solution costs (API/infrastructure, retries). Performance SLA = latency/quality commitments. When comparing architectures, eliminate options that violate the SLA first, then compare efficiency and cost (annual volume × cost delta) and whether the quality delta really affects workflow.",
  "vi": "Efficiency = ít thời gian/công sức hơn trên mỗi đơn vị công việc (vd. 47 phút → 6 phút mỗi tài liệu). Productivity = sản lượng thực sự tăng (nếu đầu ra tính phí không đổi thì năng suất chưa được hiện thực hóa). Transformation = cách làm việc mới (vd. điều chuyển nhân sự sang vai trò giá trị cao hơn). Solution Cost = chi phí giải pháp (API/hạ tầng, retry). Performance SLA = cam kết độ trễ/chất lượng. Khi so sánh kiến trúc, loại phương án vi phạm SLA trước, rồi so sánh hiệu quả và chi phí (khối lượng hằng năm × chênh lệch chi phí) và xem chênh lệch chất lượng có thực sự ảnh hưởng quy trình không.",
  "questions": [
   "A5",
   "B27",
   "B43"
  ]
 },
 {
  "id": "d5-p5",
  "domain": "D5",
  "title": "Functional vs. non-functional requirements",
  "explanation": "Functional = what the system does (extract specific fields, classify tickets into categories, produce an editable draft). Non-functional = qualities of how it does it (p95 latency under 800 ms at expected volume, availability, cost, security). Document constraints during discovery — don't defer them to the integration-design phase.",
  "vi": "Chức năng = hệ thống làm gì (trích xuất trường cụ thể, phân loại ticket vào hạng mục, tạo bản nháp có thể chỉnh sửa). Phi chức năng = chất lượng của cách làm (độ trễ p95 dưới 800 ms ở khối lượng dự kiến, tính sẵn sàng, chi phí, bảo mật). Ghi lại các ràng buộc ngay ở giai đoạn khám phá — đừng hoãn sang giai đoạn thiết kế tích hợp.",
  "questions": [
   "A53",
   "B45"
  ]
 },
 {
  "id": "d5-p6",
  "domain": "D5",
  "title": "Communicate to the audience: decision first, then their concerns",
  "explanation": "For a mixed audience (executive sponsor + engineering leads): lead with the decision, the business outcomes, and the accepted trade-offs, then give the technical rationale, alternatives, and implementation implications. For a steering committee: decision first, then each stakeholder's concern (CFO → cost/ROI; general counsel → privacy, compliance, accuracy; CIO → infrastructure, integration, scalability). For a security/compliance reviewer: threat model, control mappings, residual-risk acceptance criteria, audit traceability.",
  "vi": "Với khán giả hỗn hợp (nhà tài trợ điều hành + engineering lead): mở đầu bằng quyết định, kết quả kinh doanh và các đánh đổi được chấp nhận, sau đó là cơ sở kỹ thuật, phương án thay thế và hệ quả triển khai. Với ủy ban chỉ đạo: quyết định trước, rồi từng mối quan tâm của stakeholder (CFO → chi phí/ROI; tổng cố vấn pháp lý → quyền riêng tư, tuân thủ, độ chính xác; CIO → hạ tầng, tích hợp, khả năng mở rộng). Với người rà soát bảo mật/tuân thủ: mô hình mối đe dọa, ánh xạ kiểm soát, tiêu chí chấp nhận rủi ro tồn dư, khả năng truy vết kiểm toán.",
  "questions": [
   "A24",
   "B25",
   "B33"
  ]
 },
 {
  "id": "d5-p7",
  "domain": "D5",
  "title": "Record decisions: the ADR",
  "explanation": "The strongest artifact for audit and onboarding is an Architecture Decision Record: context, decision, alternatives considered, consequences, date, and authors. Strong decision communication also names an owner and a review cadence to revisit the decision when assumptions change and lists the alternatives with the criteria used. Don't omit rejected alternatives, rely on slides or hallway notes, or fixate on visual templates.",
  "vi": "Sản phẩm mạnh nhất cho kiểm toán và onboarding là Architecture Decision Record (ADR): bối cảnh, quyết định, các phương án đã cân nhắc, hệ quả, ngày tháng và tác giả. Truyền đạt quyết định tốt còn nêu người chịu trách nhiệm và nhịp rà soát để xem lại khi giả định thay đổi, và liệt kê các phương án kèm tiêu chí đã dùng. Không bỏ qua phương án bị loại, không dựa vào slide hay ghi chú miệng, không sa đà vào template hình thức.",
  "questions": [
   "B22",
   "B39"
  ]
 },
 {
  "id": "d5-p8",
  "domain": "D5",
  "title": "Documentation and handoff to a delivery team",
  "explanation": "A package is sufficient for implementation without ongoing architect involvement when it has integration contracts, configuration schemas, expected I/O shapes, and a decision log. A complete handoff package: architecture overview, ADRs, component contracts, evaluation framework with a reference set, runbooks, on-call playbook, and known limitations. An implementation guide for builders includes component responsibilities, contracts, sequence diagrams of main flows, configuration parameters with defaults, and runbooks. Before drafting: identify the audience and their questions, then outline the sections.",
  "vi": "Một gói tài liệu đủ để triển khai mà không cần kiến trúc sư tiếp tục tham gia khi có hợp đồng tích hợp, schema cấu hình, hình dạng I/O mong đợi và nhật ký quyết định. Gói bàn giao đầy đủ: tổng quan kiến trúc, ADR, hợp đồng thành phần, khung đánh giá kèm bộ tham chiếu, runbook, playbook on-call, các hạn chế đã biết. Hướng dẫn triển khai cho người xây dựng gồm trách nhiệm thành phần, hợp đồng, sơ đồ tuần tự các luồng chính, tham số cấu hình kèm mặc định và runbook. Trước khi soạn: xác định đối tượng đọc và câu hỏi của họ, rồi phác thảo các phần.",
  "questions": [
   "B1",
   "B13",
   "A28",
   "A43"
  ]
 },
 {
  "id": "d5-p9",
  "domain": "D5",
  "title": "Feedback sessions and alignment routines",
  "explanation": "A productive feedback session has a focused agenda, artifacts shared in advance, decisions and follow-ups captured in writing, and action owners and dates confirmed. A multi-stakeholder alignment routine sets a regular cadence for revisiting expectations, reconciles divergent positions explicitly instead of papering over them, and rotates facilitation to share ownership. Escalating every disagreement to the sponsor or recording-only approaches don't qualify.",
  "vi": "Buổi phản hồi hiệu quả có chương trình nghị sự tập trung, tài liệu chia sẻ trước, quyết định và việc theo dõi ghi bằng văn bản, người phụ trách và thời hạn được xác nhận. Quy trình đồng thuận nhiều stakeholder đặt nhịp định kỳ xem lại kỳ vọng, dung hòa lập trường khác biệt một cách tường minh thay vì che đậy, và luân phiên điều phối để chia sẻ quyền sở hữu. Chuyển mọi bất đồng lên nhà tài trợ hay chỉ ghi hình không đạt yêu cầu.",
  "questions": [
   "A41",
   "A55"
  ]
 },
 {
  "id": "d5-p10",
  "domain": "D5",
  "title": "Lifecycle: iterate, re-enter design, and carry context forward",
  "explanation": "Iteration reviews production telemetry, sampled output evaluations, and stakeholder feedback to find the highest-impact change, then plans it against the evaluation framework. Never discard the evaluation framework and reference set after go-live — carry it across iterations. Re-enter design when the architecture can't meet new requirements without changing component responsibilities or core contracts (a copy edit, alert threshold tweak, or runbook clarification does not). Continuity: keep a stakeholder register, capture lessons learned each phase as input to the next, carry the evaluation framework forward.",
  "vi": "Giai đoạn lặp rà soát telemetry production, đánh giá mẫu đầu ra và phản hồi stakeholder để tìm thay đổi tác động cao nhất, rồi lập kế hoạch dựa trên khung đánh giá. Không bao giờ bỏ khung đánh giá và bộ tham chiếu sau go-live — mang chúng qua các lần lặp. Quay lại thiết kế khi kiến trúc không đáp ứng yêu cầu mới nếu không đổi trách nhiệm thành phần hay hợp đồng cốt lõi (sửa chữ, chỉnh ngưỡng cảnh báo, làm rõ runbook thì không). Tính liên tục: duy trì sổ đăng ký stakeholder, ghi bài học kinh nghiệm cuối mỗi pha làm đầu vào cho pha sau, mang khung đánh giá đi tiếp.",
  "questions": [
   "A54",
   "B35",
   "B50"
  ]
 },
 {
  "id": "d5-p11",
  "domain": "D5",
  "title": "\"Before X\" questions: the sequencing pattern",
  "explanation": "Many questions ask which steps come BEFORE an action (pilot, instrumentation, running an experiment, drafting). The pattern is always: define/identify/decide first (what, who, which metric, which boundary), then build/configure, then pilot, then iterate based on findings, then roll out wider. Steps that analyze results, document the outcome, or scale up come AFTER the action.",
  "vi": "Nhiều câu hỏi hỏi những bước nào phải làm TRƯỚC một hành động (pilot, instrument, chạy thí nghiệm, soạn tài liệu). Mẫu luôn là: xác định/quyết định trước (cái gì, ai, chỉ số nào, ranh giới nào), rồi xây dựng/cấu hình, rồi pilot, rồi lặp theo phát hiện, rồi mới mở rộng. Các bước phân tích kết quả, ghi nhận kết quả hoặc nhân rộng nằm SAU hành động.",
  "questions": [
   "B19",
   "B36",
   "B37",
   "B42",
   "A4",
   "A7",
   "A47",
   "A60"
  ]
 }
];
