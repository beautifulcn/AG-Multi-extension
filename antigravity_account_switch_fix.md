# Antigravity IDE 升级后 AG Multi 扩展账户切换失效定位分析与整改方案

## 1. 问题概述

在 Antigravity IDE 升级到 **2.6.0**（基于 VS Code 1.107 内核与 Antigravity 2.0 架构）后，**AG Multi-extension (v3.0.0)** 原本正常的账户切换功能失效，主要表现为：
1. 切换账号后重新启动 IDE，界面提示未登录或处于初始状态（`uninitialized`），Agent 无法正常使用，聊天及状态栏处于离线状态。
2. 即使手动在官方界面登录后，AG Multi 扩展的侧边栏面板也无法正确高亮显示当前处于激活态的账号，活跃账号识别错误。

---

## 2. 核心根因定位

通过对 Antigravity IDE 内核核心代码（`out/main.js`、`out/vs/workbench/workbench.desktop.main.js`、`out/jetskiAgent/main.js`）与系统运行态 SQLite 数据库（`state.vscdb`）的逆向与动态数据对比，定位出以下 **3 个核心缺陷与 2 个环境隐患**：

### 根因 1（致命）：`antigravityUnifiedStateSync.oauthToken` 缺少 `authStateWithContextSentinelKey`

#### 机制变化
在 Antigravity IDE 2.x 之前，OAuth 凭据存储在 Topic `antigravityUnifiedStateSync.oauthToken` 中，只要求包含一个 `oauthTokenInfoSentinelKey` Entry（存储 access_token、refresh_token、expiry 等）。
而在升级到 2.6.0 后，系统引入了严格的 **统一状态同步（Unified State Sync - `uss-oauth`）状态机架构**。

在 `workbench.desktop.main.js` 与 `jetskiAgent/main.js` 中：
```javascript
// 订阅 uss-oauth Topic 状态
this.unifiedStateSyncService.subscribe("uss-oauth").then(l => {
  this._register(di(d => {
    const u = l.read(d), { state: h } = vfa(u);
    this._authState !== h && (
      this._authState = h,
      this._onDidChangeAuthState.fire(this._authState)
    );
  }));
});

// vfa 解析函数
var ETu = "authStateWithContextSentinelKey";
function vfa(t) {
  const e = t.data[ETu]?.value;
  if (!e) return xPi; // xPi 即 { state: "uninitialized", context: ... }
  try {
    const i = JSON.parse(e);
    return { ...xPi, ...i };
  } catch {
    return xPi;
  }
}
```

#### AG Multi 代码缺陷
在 [protobuf.utils.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/utils/protobuf.utils.ts#L162-L175) 中：
```typescript
static createUnifiedOAuthToken(
  accessToken: string,
  refreshToken: string,
  expirySeconds: number,
  isGcpTos = false,
  idToken?: string,
  email?: string,
): string {
  const oauthInfo = this.createOAuthInfo(accessToken, refreshToken, expirySeconds, isGcpTos, idToken, email);
  // 错误：仅仅写入了单 Entry 的 oauthTokenInfoSentinelKey
  return this.createUnifiedStateEntry('oauthTokenInfoSentinelKey', oauthInfo);
}
```
**后果**：注入的 `oauthToken` 只有单个 Entry（长约 736 字符，而官方登录写入的是包含 2 个 Entry 的 1072 字符）。缺少了 `authStateWithContextSentinelKey`，`vfa(u)` 直接降级返回 `{ state: "uninitialized" }`，IDE 认为**用户未初始化登录**，因此整个 Agent 会话系统拒绝工作！

---

### 根因 2（关键）：`extractEmailFromUserStatus` 优先读取了昵称 Field 3，导致活跃账号识别彻底错位

#### 机制变化
在官方升级后的 `UserStatus` Protobuf Schema 中：
- `Field 3`: `name`（用户昵称/显示名，如 `"王保华"`）
- `Field 7`: `email`（用户邮箱地址，如 `"wangbaohuacn@gmail.com"`）

#### AG Multi 代码缺陷
在 [state-db.service.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/infrastructure/storage/state-db.service.ts#L532-L535) 中：
```typescript
// Level 6: Extract email from UserStatus (field 3 or field 7)
const emailField3 = this.extractStringField(userStatusBytes, 3);
const emailField7 = this.extractStringField(userStatusBytes, 7);

return emailField3 || emailField7 || null; // 错误：优先返回了 Field 3！
```
**实测结果**：
- 旧逻辑返回：`"王保华"`
- 预期返回：`"wangbaohuacn@gmail.com"`

**后果**：`readCurrentEmailFromDb()` 返回了中文昵称，导致在 [extension.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/extension.ts#L141-L156) 和 [accounts-webview.provider.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/presentation/providers/accounts-webview.provider.ts) 中拿到的 `activeEmail` 是 `"王保华"`，与已保存的邮箱比对全部为 `false`，界面永远无法识别激活账号。

---

### 根因 3：`userStatus` 注入载荷残缺（缺少头像与字段不规范）

#### 机制变化
升级后的 Antigravity 2.x 左下角/顶部头像以及 Experience Pill 依赖 `UserStatus` 中的字段：
- `Field 2 (varint)`: `1`
- `Field 3 (string)`: 用户显示名称 (`displayName`)
- `Field 7 (string)`: 用户邮箱 (`email`)
- `Field 38 (string)`: 用户头像链接 (`profile_picture_url`)

#### AG Multi 代码缺陷
原有 [protobuf.utils.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/utils/protobuf.utils.ts#L180-L185)：
```typescript
static createMinimalUserStatusPayload(email: string): Uint8Array {
  return this.concatBytes(
    this.encodeStringField(3, email), // 错误：把 email 当作 name 写入了 Field 3
    this.encodeStringField(7, email)
  );
}
```
**后果**：缺少 Field 2 和 Field 38，导致新版 IDE 在解析 `UserStatus` 时 profilePictureUrl 为空，个人资料与头像无法渲染。

---

### 次要隐患 4：Windows 安装路径硬编码，不支持非 C 盘（用户安装在 D 盘）

#### AG Multi 代码缺陷
在 [version.utils.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/utils/version.utils.ts#L75-L82) 及 [state-db.service.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/infrastructure/storage/state-db.service.ts#L438-L446) 中，路径检测写死了 `process.env.PROGRAMFILES`（默认为 `C:\Program Files`）：
```typescript
const possiblePaths = [
  path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity IDE', 'Antigravity IDE.exe'),
  path.join(process.env.PROGRAMFILES || '', 'Antigravity IDE', 'Antigravity IDE.exe'),
  // ... 全是 C 盘
];
```
而用户机器上的实际安装路径为：`D:\Program Files\Antigravity IDE\Antigravity IDE.exe`。
如果在非 Extension 进程或版本检测调用中，会导致版本检测返回 `null`，可执行文件重启候选列表丢失。
**优化方案**：在 VS Code / Antigravity IDE 插件中，可直接通过 `vscode.env.appRoot`（指向 `.../resources/app`）向上推导两级得到实际运行的 IDE 路径，彻底消除盘符写死的脆弱性。

---

### 次要隐患 5：Worker 注入阶段的数据库并发写锁（缺少重试）

在 Antigravity 2.x 中，主进程退出时伴随看门狗与后台服务（如 `agy.exe`）资源释放，在少数情况下 1.5 秒延时不足以释放 `state.vscdb` 的独占锁。如果在 Worker 脚本执行 `fs.writeFileSync` 时被锁阻挡，会导致 Worker 抛出未捕获异常退出，数据库写入中断。应当在 Worker 的 sqlite 操作中加入文件锁定重试。

---

## 3. 整改代码实施建议

### 实施项 1：修复 `ProtobufUtils`（补全双 Entry 与 UserStatus 字段）

修改文件：[src/core/utils/protobuf.utils.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/utils/protobuf.utils.ts)

```typescript
  /**
   * Convenience method to build the final OAuthToken Topic for state.vscdb.
   *
   * Antigravity IDE 2.x requires BOTH:
   * 1. oauthTokenInfoSentinelKey (Protobuf OAuthInfo payload)
   * 2. authStateWithContextSentinelKey (JSON auth state: { state: "signedIn", context: ... })
   */
  static createUnifiedOAuthToken(
    accessToken: string,
    refreshToken: string,
    expirySeconds: number,
    isGcpTos = false,
    idToken?: string,
    email?: string,
    projectId?: string,
  ): string {
    // 1. Build the OAuthInfo protobuf (actual tokens)
    const oauthInfo = this.createOAuthInfo(accessToken, refreshToken, expirySeconds, isGcpTos, idToken, email);
    const oauthInfoBase64 = Buffer.from(oauthInfo).toString('base64');

    // 2. Build authStateWithContext JSON payload required by Antigravity 2.x
    const authStatePayload = JSON.stringify({
      state: 'signedIn',
      context: {
        project: projectId || '',
        showProjectError: false,
        errorMessage: '',
        ineligibleMessage: '',
        verificationUrl: '',
        isGcpTos: isGcpTos,
        browserOpenFailed: false,
        appealUrl: '',
        appealLinkText: '',
      },
    });

    // 3. Compose multi-entry Topic
    return this.createMultiEntryTopic([
      { sentinelKey: 'oauthTokenInfoSentinelKey', value: oauthInfoBase64 },
      { sentinelKey: 'authStateWithContextSentinelKey', value: authStatePayload },
    ]);
  }

  /**
   * Builds the UserStatus payload for state.vscdb according to Antigravity 2.x schema:
   * Field 2 (varint): disable_telemetry / status flag = 1
   * Field 3 (string): displayName (fallback to email)
   * Field 7 (string): email
   * Field 38 (string): profile_picture_url (optional)
   */
  static createUserStatusPayload(
    email: string,
    displayName?: string,
    avatarUrl?: string
  ): Uint8Array {
    const fields: Uint8Array[] = [
      this.encodeVarintField(2, 1),
      this.encodeStringField(3, displayName || email),
      this.encodeStringField(7, email),
    ];
    if (avatarUrl) {
      fields.push(this.encodeStringField(38, avatarUrl));
    }
    return this.concatBytes(...fields);
  }
```

---

### 实施项 2：修复 `StateDbService` 中的邮箱解析与载荷生成

修改文件：[src/infrastructure/storage/state-db.service.ts](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/infrastructure/storage/state-db.service.ts)

#### 2.1 修复 `extractEmailFromUserStatus`（优先 Field 7 且校验邮箱格式）
```typescript
  /**
   * Extracts the email from a base64-encoded userStatus protobuf.
   * In Antigravity 2.x:
   * - Field 3 is displayName (e.g. "王保华")
   * - Field 7 is actual email (e.g. "wangbaohuacn@gmail.com")
   */
  private extractEmailFromUserStatus(base64Value: string): string | null {
    try {
      const topicBytes = Buffer.from(base64Value, 'base64');
      const dataEntryBytes = this.extractField(topicBytes, 1);
      if (!dataEntryBytes) return null;

      const rowBytes = this.extractField(dataEntryBytes, 2);
      if (!rowBytes) return null;

      const innerBase64 = this.extractStringField(rowBytes, 1);
      if (!innerBase64) return null;

      const userStatusBytes = Buffer.from(innerBase64, 'base64');

      // CRITICAL FIX: In Antigravity 2.x, Field 7 is the email!
      // Field 3 is displayName. Only treat Field 3 as email if it actually contains '@'.
      const emailField7 = this.extractStringField(userStatusBytes, 7);
      if (emailField7 && emailField7.includes('@')) {
        return emailField7.trim();
      }

      const emailField3 = this.extractStringField(userStatusBytes, 3);
      if (emailField3 && emailField3.includes('@')) {
        return emailField3.trim();
      }

      return emailField7 || emailField3 || null;
    } catch (e) {
      Logger.getInstance().error('Failed to parse userStatus protobuf', e);
      return null;
    }
  }
```

#### 2.2 修复 `injectAccountState` 中 `oauthToken` 与 `userStatus` 的调用
```typescript
      // ── Step 3: Build payloads ──
      const isGcpTos = this.shouldEnableGcpTos(account.email);

      const oauthToken = ProtobufUtils.createUnifiedOAuthToken(
        tokens.accessToken,
        tokens.refreshToken,
        tokens.expiresAt,
        isGcpTos,
        undefined,
        account.email,
        account.projectId
      );

      const userStatusPayload = ProtobufUtils.createUserStatusPayload(
        account.email,
        account.name,
        account.avatarUrl
      );
      const userStatus = ProtobufUtils.createUnifiedStateEntry('userStatusSentinelKey', userStatusPayload);
```

#### 2.3 增强 `findAntigravityExe`（优先基于 `vscode.env.appRoot` 解析，兼容跨盘符）
```typescript
  private findAntigravityExe(): string | undefined {
    // 1. Try resolving relative to vscode.env.appRoot (e.g. D:\Program Files\Antigravity IDE\resources\app -> D:\Program Files\Antigravity IDE)
    try {
      if (vscode.env.appRoot) {
        const rootDir = path.resolve(vscode.env.appRoot, '..', '..');
        const candidateNames = ['Antigravity IDE.exe', 'Antigravity.exe'];
        for (const name of candidateNames) {
          const candidatePath = path.join(rootDir, name);
          if (fs.existsSync(candidatePath)) {
            return candidatePath;
          }
        }
      }
    } catch {}

    // 2. Scan standard installation locations across system drives
    if (process.platform === 'win32') {
      const drives = ['C:', 'D:', 'E:'];
      const candidates: string[] = [
        path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity IDE', 'Antigravity IDE.exe'),
        path.join(process.env.PROGRAMFILES || '', 'Antigravity IDE', 'Antigravity IDE.exe'),
      ];
      for (const drive of drives) {
        candidates.push(path.join(drive, 'Program Files', 'Antigravity IDE', 'Antigravity IDE.exe'));
        candidates.push(path.join(drive, 'Program Files', 'Antigravity', 'Antigravity.exe'));
      }
      return candidates.find(c => fs.existsSync(c));
    }
    return undefined;
  }
```

---

## 4. 验证清单与整改步骤

1. **修改源码**：
   - 更新 `src/core/utils/protobuf.utils.ts`
   - 更新 `src/infrastructure/storage/state-db.service.ts`
2. **本地测试与构建**：
   - 运行 `npm run compile` 确认类型校验无误。
   - 运行 `npm run build` 打包 `dist/extension.js`。
3. **功能验证**：
   - 打开 AG Multi 侧边栏，确认当前已登录账号正确显示绿色勾选与激活态（不再显示为未绑定或识别错误）。
   - 执行切换账号流程，确认弹窗确认后窗口正常关闭，注入完成后 IDE 自动重启拉起，且无缝进入目标账号已登录状态（无需二次扫码或重新授权）。

---

## 5. 设置界面旧账号残留根因与二次修复记录

### 5.1 现场现象
在初版修复后，状态栏与插件识别已成功切换至 `cnbeautiful@gmail.com`，但 Antigravity IDE 的原生设置页面（Give Feedback 下方）头像依然显示 `王保华 (wangbaohuacn@gmail.com)`。

### 5.2 根因定位
1. **官方内部扩展 ID 升级**：
   - Antigravity 1.x 中为 `google.antigravity`，原插件在切换时将其置空。
   - Antigravity 2.x 中变更为 `google.google-antigravity`。
2. **设置界面存储读取逻辑**：
   - 设置界面的 Jetski 前端组件（`cin` 与 `StorageGetItems`）直接从 `google.google-antigravity` 键下的 `antigravity-storage` 读取 `agy.onboarding.lastLoginUsername`。
   - 由于原注入逻辑未更新该键，设置面板直接取出了历史留存账号，导致视觉上显示旧账号。

### 5.3 修复措施
1. 在 [`app.constants.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/constants/app.constants.ts) 中增加：
   - `MODERN_STORAGE: 'google.google-antigravity'`
   - `PROFILE_URL: 'antigravity.profileUrl'`
2. 在 [`state-db.service.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/infrastructure/storage/state-db.service.ts) 的 `injectAccountState` 中：
   - 注入前读取当前的 `google.google-antigravity`，将其中的 `agy.onboarding.lastLoginUsername` 与 `jetski.onboarding.lastLoginUsername` 同步为新目标账号。
   - 将 `MODERN_STORAGE` 与 `PROFILE_URL` 一并加入 Worker 的待写入行列表中，彻底杜绝历史残留。
3. 产物已重新打包并部署至 `C:\Users\freeking\.antigravity-ide\extensions\freestar.ag-multi-3.0.0\dist\extension.js`。

---

## 6. 切换未生效、网络代理连接超时与交互流程终极修复记录

### 6.1 现场现象与困境
用户从 `cnbeautiful@gmail.com` 尝试切换至 `beautifuler@gmail.com` 时：
- 底部右侧状态栏显示为 `beautifuler | 💰 0/0/0/0/0/0`；
- 但左侧 Antigravity 设置页面左下角依然显示为旧账号 `beautiful cn (cnbeautiful@gmail.com)`；
- 用户手动执行“重载窗口（Reload Window）”，重启后依然停留在旧账号。

### 6.2 深入排查与三大终极根因

1. **网络代理超时导致切换流程中途夭折（核心硬阻断）**：
   - 用户本地环境开启了系统代理（注册表 `ProxyEnable=1`，地址 `127.0.0.1:10808`）；
   - 切换账号时，系统检测到距离上一次授权已过期，需通过 `authService.refreshAccessToken` 刷新 Token；
   - 原代码直接调用 Node.js 原生全局 `fetch()`。由于 Node 原生 fetch（Undici）**默认不读取 Windows 注册表和系统环境变量中的代理**，导致直接向 `oauth2.googleapis.com:443` 直连发请求；
   - 直连 10 秒后触发 `UND_ERR_CONNECT_TIMEOUT` 异常，进入 catch 分支直接 `return` 退出；
   - **后果**：底层的 `injectAccountState` 和 Worker 写入流程**根本没有被调用**，后台日志中没有产生任何 Worker 启动记录！

2. **双重模态弹窗与流程中断**：
   - 在侧边栏 Webview 点击切换时，先弹出了一个模态确认框（点击“是”）；
   - 紧接着在 `triggerWorkerAndClose` 中又弹出了第二个模态确认框（“已成功切换，现在重新加载？”）；
   - 连续模态弹窗极易被误关或取消；一旦未点击“现在重新加载”，`choice !== actionYes` 导致 Worker 派发直接取消。

3. **误用“重载窗口（Reload Window）”而非“完全退出重启”**：
   - Antigravity 2.6.0 主进程在内存中常驻，重载窗口时主进程不退出，其内存缓存不仅不会被刷新，反而在窗口重载瞬间把旧账号回写覆盖磁盘 SQLite；
   - 必须通过 Worker 机制退出所有 IDE 进程，写入磁盘 SQLite 后由独立批处理脚本拉起。

### 6.3 完整整改实施

1. **实现智能网络代理适配工具**（[`src/core/network/http.utils.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/network/http.utils.ts)）：
   - 自动探测 VS Code 配置 `http.proxy`、环境变量及 Windows 注册表 `127.0.0.1:10808`；
   - 使用 Node.js 原生 HTTP CONNECT 隧道代理 HTTPS 请求（零额外 npm 依赖），秒级连通 Google OAuth；
   - 替换 [`auth.service.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/infrastructure/auth/auth.service.ts) 与 [`api.client.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/core/network/api.client.ts) 中的所有直连 fetch。
2. **精简交互流程并加固退出机制**（[`state-db.service.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/infrastructure/storage/state-db.service.ts) 与 [`accounts-webview.provider.ts`](file:///e:/Users/freeking/source/repos/AG%20Multi-extension/src/presentation/providers/accounts-webview.provider.ts)）：
   - 侧边栏确认后直接执行，去除重复弹窗；
   - 退出窗口时优先使用 `workbench.action.quit` 彻底退出主进程；
   - 刷新 Token 异常时输出详细原因，杜绝静默失败。
3. **重新编译、构建与热部署**：
   - `npm run compile` 及 `npm run build` 成功；
   - 生成并更新了 `ag-multi-3.0.0.vsix`；
   - 最新产物已直接同步至运行目录 `C:\Users\freeking\.antigravity-ide\extensions\freestar.ag-multi-3.0.0\dist\`。

## 7. 3.0.2：重启后自动退出登录的实际根因（2026-11-18）

### 7.1 故障截图与后台日志相互印证

`故障截图/2026-11-15_224600.jpg` 中，AG Multi 显示目标账户，而原生状态栏显示 `Antigravity: Sign in`；随后插件报告无法确认切换，状态栏显示无账户。

故障时段的实际日志 `C:\Users\freeking\.gemini\antigravity\log\cli-20261115_224445.log` 显示：

```text
22:44:56 auth_status_telemetry.go:58 has_token=true
22:44:58 auth_status_telemetry.go:81 valid=true
22:45:00 aicode_scope.go:88 OAuth token lacks https://www.googleapis.com/auth/aicode
22:45:00 rpcs_auth.go:513 Signing out personal consumer user whose token lacks https://www.googleapis.com/auth/aicode so the next sign-in grants it
```

系统凭据 `gemini:antigravity` 随后变为 `token: null`，并包含 `aicode_scope_sign_out_attempted_at`。这证明旧版授权确实能被读取，但后台因缺少新的权限主动退出登录；仅同步数据库或系统凭据不能解决这个问题。

### 7.2 修复措施

1. OAuth 授权请求新增 `https://www.googleapis.com/auth/aicode`，保留离线授权与强制 consent。
2. 授权、刷新令牌时保存 Google 实际返回的 `scope`；响应未携带权限时查询 Google tokeninfo，不能根据请求列表推断已获授权。
3. 切换前刷新令牌并确认 Google 返回的账户身份。旧个人账户缺少新权限时，使用目标邮箱作为 `login_hint` 打开浏览器重新授权；身份与权限通过核验后才保存新凭据并继续切换，保留账户别名、额度及设备配置。
4. 主切换服务与独立 Worker 都在写入原生个人账户前检查权限。授权被拒绝、选错账户或取消时，不写入目标账户凭据、不关闭 IDE。
5. 重启后要求后台账户、有效的系统令牌及 IDE 账户状态连续一致 20 秒，再提示成功。检测到后台因权限不足退出登录时给出对应原因。

### 7.3 旧账户迁移说明

刷新已有令牌不能增加它此前未获授予的权限。旧账户需要通过 Google 授权页面补充一次权限，之后切换使用更新后的刷新令牌。不要伪造权限列表或篡改后台的退出登录标记来跳过这一步。

## 8. 3.0.3：已保存账户的激活与浏览器授权分离（2026-11-21）

当天 `logs/20261121T095625/window1/exthost/output_logging_20261121T095627/3-AG Multi.log` 显示，09:59 激活 `wangbaohuacn@gmail.com` 后进入缺少 AI Code 权限的重新授权分支，打开浏览器并等待 OAuth 回调；未出现 Worker 启动记录。这说明退出和重启步骤尚未执行，不能把等待授权当成账户切换。

调整后的流程：

1. 面板静默检查保存的授权，直接复用已完整授权的账户；缺少权限的账户显示“补充授权”。
2. “激活”只刷新保存的凭据、核对账户身份和权限，并在一次确认后保存文件、派发独立 Worker、退出并重启 IDE；不会调用浏览器登录。
3. “补充授权”或“重新登录”是明确的独立操作，只更新保存的授权。成功后再激活，避免登录页面与 IDE 重启混在同一流程。
4. 为每个账户串行处理凭据读写。后台刷新采用比较当前凭据后再写入的方式，拒绝覆盖后续登录取得的新凭据；读取时避免取到不一致的令牌组合。
5. 网络暂时失败不会将账户标记为必须重新登录；Google 明确返回 `invalid_grant` 才进入重新登录状态。
6. 后台身份读取增加 `GetAuthStatus.authResult.hasValidAuth` 核验，只有有效认证才采用 `GetUserStatus` 返回的邮箱。

现场只读核验确认 `beautifuler@gmail.com` 的 Google 刷新授权含 AI Code 权限，当前后台认证有效。其正常激活应直接使用已保存凭据。

## 9. 3.0.4：OAuth 已授权但 Antigravity 要求账户资格验证（2026-11-21）

11:23 对 `cnbeautiful@gmail.com` 的实际切换已完成退出、系统凭据及 IDE 状态写入、重新启动。系统凭据和 `GetUserStatus.email` 均为目标账户，但 `GetAuthStatus` 返回 `ineligible`，没有有效认证标志。

直接使用该账户有效令牌请求正式服务 `https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist`，得到 HTTP 200 和 `ineligibleTiers[0].reasonCode = VALIDATION_REQUIRED`。正式及 daily 服务返回同样的官方原因：当前账户需要进一步验证才能使用 Antigravity。这个结果独立于已完成的 OAuth 权限授权，也不能用额度接口的成功响应抵消。

本轮调整：

1. 激活前使用正式 `loadCodeAssist` 执行完整资格检查。`currentTier` 或 `paidTier` 才证明已取得使用资格；可选择的 `allowedTiers` 不作为已可用证明。
2. 对 `VALIDATION_REQUIRED` 显示“验证账户”，使用官方提供的 Google 验证地址；验证后通过“检查可用状态”重新查询，再执行激活。
3. 已有账户、令牌与 OAuth 权限保留。激活不会自动打开验证网页，无法使用的账户不会被派发到退出和写入流程。
4. 后台身份读取保留已登录但不可用的实际邮箱及原因；重启核验报告 `VALIDATION_REQUIRED`，避免只返回无账户或通用超时。

账户资格验证由 Google 决定。插件只能检查资格并提供官方入口，不能将需要验证的账户伪造为可用。
