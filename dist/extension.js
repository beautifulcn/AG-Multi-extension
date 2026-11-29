"use strict";var jt=Object.create;var Ae=Object.defineProperty;var Vt=Object.getOwnPropertyDescriptor;var qt=Object.getOwnPropertyNames;var Ht=Object.getPrototypeOf,Kt=Object.prototype.hasOwnProperty;var Qe=(s,e)=>()=>(s&&(e=s(s=0)),e);var ze=(s,e)=>{for(var t in e)Ae(s,t,{get:e[t],enumerable:!0})},Xe=(s,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of qt(e))!Kt.call(s,i)&&i!==t&&Ae(s,i,{get:()=>e[i],enumerable:!(r=Vt(e,i))||r.enumerable});return s};var x=(s,e,t)=>(t=s!=null?jt(Ht(s)):{},Xe(e||!s||!s.__esModule?Ae(t,"default",{value:s,enumerable:!0}):t,s)),Ze=s=>Xe(Ae({},"__esModule",{value:!0}),s);var at={};ze(at,{API:()=>V,DEFAULTS:()=>er,EXTENSION_DISPLAY_NAME:()=>Qt,EXTENSION_ID:()=>Jt,EXTENSION_PREFIX:()=>Xt,NATIVE_AUTH:()=>de,OAUTH:()=>T,PERSONAL_EMAIL_DOMAINS:()=>he,SECRET_KEYS:()=>q,SENTINEL_KEYS:()=>Zt,STATE_DB_KEYS:()=>L,STORAGE_JSON_KEYS:()=>ue,STORAGE_KEYS:()=>z});var Jt,Qt,Xt,ot,T,V,z,q,L,de,Zt,er,he,ue,H=Qe(()=>{"use strict";Jt="ag-multi",Qt="AG Multi",Xt="ag-multi",ot="https://www.googleapis.com/auth/aicode",T={CLIENT_ID:"1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com",CLIENT_SECRET:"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",REDIRECT_PATH:"/oauth-callback",PORTS:[8888,8889,8890,8891,8892],SCOPES:[ot,"https://www.googleapis.com/auth/cloud-platform","https://www.googleapis.com/auth/userinfo.email","https://www.googleapis.com/auth/userinfo.profile","https://www.googleapis.com/auth/cclog","https://www.googleapis.com/auth/experimentsandconfigs"],AICODE_SCOPE:ot,TOKEN_URL:"https://oauth2.googleapis.com/token",TOKEN_INFO_URL:"https://oauth2.googleapis.com/tokeninfo",AUTH_URL:"https://accounts.google.com/o/oauth2/v2/auth",USERINFO_URL:"https://www.googleapis.com/oauth2/v2/userinfo"},V={LOAD_CODE_ASSIST:"https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist",FETCH_CREDITS:"https://cloudcode-pa.googleapis.com/v1internal:fetchCredits",DAILY_LOAD_CODE_ASSIST:"https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist",QUOTA_SUMMARY_PATH:"/v1internal:retrieveUserQuotaSummary",FETCH_MODELS_URLS:["https://daily-cloudcode-pa.sandbox.googleapis.com/v1internal:fetchAvailableModels","https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels","https://cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels"],DEFAULT_VERSION:"1.22.2"},z={ACCOUNTS_LIST:"antigravity.accounts.list",ACTIVE_ACCOUNT:"antigravity.accounts.active",ALIASES:"antigravity.accounts.aliases",LAST_REFRESH:"antigravity.accounts.lastRefresh",SETTINGS:"antigravity.settings",PREFERRED_MODEL:"antigravity.settings.preferredModel",BALANCES_LAST_REFRESHED:"antigravity.balances.lastRefreshedAt"},q={REFRESH_TOKEN:s=>`antigravity.account.${s}.refreshToken`,ACCESS_TOKEN:s=>`antigravity.account.${s}.accessToken`,METADATA:s=>`antigravity.account.${s}.metadata`},L={OAUTH_TOKEN:"antigravityUnifiedStateSync.oauthToken",USER_STATUS:"antigravityUnifiedStateSync.userStatus",ENTERPRISE_PREFS:"antigravityUnifiedStateSync.enterprisePreferences",AUTH_STATUS:"antigravityAuthStatus",ONBOARDING:"antigravityOnboarding",LEGACY:"google.antigravity",MODERN_STORAGE:"google.google-antigravity",PROFILE_URL:"antigravity.profileUrl",TELEMETRY_SERVICE_MACHINE_ID:"telemetry.serviceMachineId",STORAGE_SERVICE_MACHINE_ID:"storage.serviceMachineId",TELEMETRY_FIRST_SESSION_DATE:"telemetry.firstSessionDate",TELEMETRY_LAST_SESSION_DATE:"telemetry.lastSessionDate",TELEMETRY_CURRENT_SESSION_DATE:"telemetry.currentSessionDate",ONBOARDING_JETSKI_USERNAME:"jetski.onboarding.lastLoginUsername",ONBOARDING_JETSKI_GCP_TOS:"jetski.onboarding.lastLoginIsGcpTos",ONBOARDING_JETSKI_STRATEGY:"jetski.onboarding.lastLoginStrategy",ONBOARDING_AGY_USERNAME:"agy.onboarding.lastLoginUsername",ONBOARDING_AGY_GCP_TOS:"agy.onboarding.lastLoginIsGcpTos"},de={SERVICE:"gemini",ACCOUNT:"antigravity",WINDOWS_TARGET:"gemini:antigravity",FALLBACK_FILE:"jetski-standalone-oauth-token",AUTH_SYNC_KEY:"antigravity.authSync",EXTENSION_IDS:["google.google-antigravity","google.antigravity"],SWITCH_DIRECTORY:"ag-multi-account-switch"},Zt={OAUTH_TOKEN:"oauthTokenInfoSentinelKey",USER_STATUS:"userStatusSentinelKey",ENTERPRISE_PROJECT:"enterpriseGcpProjectId"},er={REFRESH_INTERVAL_MS:15*60*1e3,LOW_CREDIT_THRESHOLD:100,BUSY_TIMEOUT_MS:3e3,MAX_RETRIES:3,RETRY_DELAY_MS:150},he=["@gmail.com","@googlemail.com","@outlook.com","@hotmail.com","@live.com","@yahoo.com","@icloud.com","@me.com","@aol.com","@protonmail.com","@proton.me","@mail.com","@yandex.com","@zoho.com"],ue={MACHINE_ID:"telemetry.machineId",MAC_MACHINE_ID:"telemetry.macMachineId",DEV_DEVICE_ID:"telemetry.devDeviceId",SQM_ID:"telemetry.sqmId",SERVICE_MACHINE_ID:"storage.serviceMachineId"}});var _t={};ze(_t,{generateDeviceProfile:()=>Oe,generatePlausibleFirstSessionDate:()=>Mt});function Oe(){return{machineId:`auth0|user_${fe.randomBytes(16).toString("hex")}`,macMachineId:fe.randomUUID(),devDeviceId:fe.randomUUID(),sqmId:`{${fe.randomUUID().toUpperCase()}}`,firstSessionDate:Mt()}}function Mt(){let s=Date.now(),e=30,r=e+Math.floor(Math.random()*(90-e+1)),i=Math.floor(Math.random()*864e5);return new Date(s-r*864e5+i).toUTCString()}var fe,Ge=Qe(()=>{"use strict";fe=x(require("crypto"))});var vr={};ze(vr,{activate:()=>hr,deactivate:()=>fr});module.exports=Ze(vr);var _=x(require("vscode"));var et=x(require("vscode")),tt=(i=>(i[i.DEBUG=0]="DEBUG",i[i.INFO=1]="INFO",i[i.WARN=2]="WARN",i[i.ERROR=3]="ERROR",i))(tt||{}),p=class s{static instance;outputChannel;level=1;constructor(){this.outputChannel=et.window.createOutputChannel("AG Multi")}static getInstance(){return s.instance||(s.instance=new s),s.instance}setLevel(e){this.level=e}debug(e,...t){this.log(0,e,...t)}info(e,...t){this.log(1,e,...t)}warn(e,...t){this.log(2,e,...t)}error(e,...t){this.log(3,e,...t)}show(){this.outputChannel.show(!0)}dispose(){this.outputChannel.dispose()}log(e,t,...r){if(e<this.level)return;let i=new Date().toISOString(),n=tt[e].padEnd(5),o=r.length>0?` | ${JSON.stringify(r)}`:"",a=`[${i}] [${n}] ${t}${o}`;this.outputChannel.appendLine(a),e===3&&console.error(`[AG Multi] ${t}`,...r)}};var rt={common:{appName:"AG Multi",loading:"Loading...",error:"Error",success:"Success",confirm:"Confirm",cancel:"Cancel",save:"Save",delete:"Delete",edit:"Edit",refresh:"Refresh",close:"Close",yes:"Yes",no:"No",ok:"OK",back:"Back",next:"Next",settings:"Settings",search:"Search...",noResults:"No results found",retry:"Retry"},commands:{openPanel:{placeholder:"Account Manager panel will be implemented soon."},addAccount:{placeholder:"Add Account flow will be implemented soon."},switchAccount:{placeholder:"Switch Account flow will be implemented soon."},refreshBalances:{placeholder:"Balance refresh will be implemented soon."},setLanguage:{placeholder:"Select display language"}},accounts:{title:"Accounts",addButton:"Add Account",removeButton:"Remove Account",switchButton:"Switch",refreshButton:"Refresh",settingsButton:"Settings",noAccounts:"No accounts added yet",addFirstAccount:"Add your first account to get started",active:"Active",inactive:"Inactive",expired:"Expired",blocked:"Temporarily Blocked",alias:{title:"Account Alias",placeholder:"Enter a nickname for this account",save:"Save Alias"},confirmDelete:"Are you sure you want to remove this account?",deleteWarning:"This will permanently remove the account and its stored tokens.",balance:"{{amount}} credits",balanceOf:"{{amount}} / {{total}} credits",plan:{free:"Free",premium:"AI Premium",ultra:"AI Ultra",unknown:"Unknown Plan"},status:{active:"Active",lowBalance:"Low Balance",depleted:"Credits Depleted",expired:"Token Expired",error:"Connection Error"},sort:{byBalance:"Sort by Balance",byDate:"Sort by Date Added",byName:"Sort Alphabetically"},noExportAccounts:"No accounts to export.",preparingExport:"Preparing export data...",noValidExportData:"No valid data found to export.",saveBackup:"Save Backup",exportSuccess:"\u2705 Successfully exported {{count}} accounts (encrypted).",exportFailed:"\u274C Export failed: {{error}}",exportPasswordPrompt:"Set a password to protect this backup (min 6 characters)",exportPasswordPlaceholder:"Enter backup password",exportPasswordConfirm:"Confirm the backup password",passwordTooShort:"Password must be at least 6 characters",passwordMismatch:"\u274C Passwords do not match. Export cancelled.",importPasswordPrompt:"Enter the password used to encrypt this backup",importPasswordPlaceholder:"Enter backup password",wrongPassword:"\u274C Wrong password or corrupted file. Please try again.",legacyFormatWarning:"\u26A0\uFE0F This backup uses an older unencrypted format. Consider re-exporting with the new encrypted format for better security.",selectBackup:"Select Backup File",verifyingFile:"Verifying file...",invalidFile:"\u274C The selected file is invalid or corrupted.",noBackupData:"\u274C The file does not contain valid backup data.",incompleteAccount:"\u274C Account data for {{email}} is incomplete.",importingAccounts:"Importing accounts...",importSuccess:"\u2705 Successfully imported {{count}} accounts.",importSkipped:`
\u23ED\uFE0F Skipped {{count}} accounts (already exist).`,importFailed:"\u274C Import failed: {{error}}",confirmSwitch:`Are you sure you want to activate the account:
{{email}}?`,refreshingBalances:"Refreshing balances...",refreshingAccount:"Refreshing",refreshSuccess:"\u2705 All balances refreshed successfully.",cancelRefresh:"Cancel",refreshCancelled:"Refresh cancelled.",cancellingRefresh:"Cancelling...",confirmCancelTitle:"Cancel Refresh?",confirmCancelMessage:"Are you sure you want to stop updating balances?",confirmCancelYes:"Yes, Stop",confirmCancelNo:"Continue",models:"Models",availableModels:"Available Models ({{count}})",activate:"Activate",remove:"Remove",reAuthenticate:"Re-sign in",completeAuthorization:"Update permissions",verifyAccount:"Verify account",checkEligibility:"Check availability",verificationRequired:"Needs verification",ineligible:"Unavailable",verificationBanner:"Google granted the login permissions, but requires verification of this account's Antigravity eligibility. Verify the account, check availability, then activate it.",permissionsRequired:"Needs permissions",permissionsBanner:"This account's login is saved. Update the permissions required by Antigravity once, then activate it directly.",expiredBanner:"Session expired. Please sign in again to restore access.",noAvailableModels:"No models available",preferred:"Preferred",noAccountsRegistered:"No accounts registered yet.",addNewAccount:"\u2795 Add New Account",more:"More",exportAccounts:"Export Accounts",importAccounts:"Import Accounts",settings:"Settings",searchPlaceholder:"Search by name or email...",noSearchResults:"No accounts match your search."},statusBar:{noAccount:"No account",credits:"{{amount}} credits",tooltip:"Click to switch account"},notifications:{lowBalance:"\u26A0\uFE0F Low balance on {{email}}: {{amount}} credits remaining",depleted:"\u{1F534} Credits depleted on {{email}}! Switching to next account...",switched:"\u2705 Switched to {{email}} ({{amount}} credits)",tokenExpired:"\u{1F511} Token expired for {{email}}. Please re-authenticate.",connectionError:"\u274C Failed to connect to {{email}}",refreshComplete:"\u2705 All balances refreshed",refreshFailed:"\u26A0\uFE0F Quota sync failed for {{count}} account(s). Please try again."},auth:{signingIn:"Signing in with Google...",waitingForBrowser:"Waiting for browser authentication...",authSuccess:"Successfully authenticated!",authFailed:"Authentication failed. Please try again.",browserOpened:"A browser window has been opened for sign-in.",reAuthenticating:"Re-authenticating {{email}}..."},settings:{title:"Settings",refreshInterval:{label:"Refresh Interval",description:"How often to refresh balance data (in minutes)"},autoRefresh:{label:"Auto-Refresh",description:"Automatically refresh balances when opening the panel"},lowCreditThreshold:{label:"Low Credit Threshold",description:"Warn when credits drop below this amount"},language:{label:"Language",description:"Display language for the extension"},export:"Export Settings",import:"Import Settings"},webview:{unspecified:"Unspecified",availableNow:"Available Now",renewsInDaysMins:"Renews in {{days}}d {{mins}}m",renewsInDaysHoursMins:"Renews in {{days}}d {{hours}}h {{mins}}m",renewsInHoursMins:"Renews in {{hours}}h {{mins}}m",selectThisModel:"Select this model",veryLowBalance:"Very low balance",showAvailableModels:"Show available models",activatePreferredModel:"Activate this preferred model",preferredModelSort:"Preferred Model for Sorting",noSelectionDefault:"None (Default Sort)",sortExplanation:"Accounts will be sorted by the balance of this model first.",loginRequired:"Sign in to an account to enable this option",activating:"Activating...",checkingLogin:"Checking login\u2026",authorizing:"Waiting for consent\u2026",language:"Language",languageAuto:"Auto (System Default)",autoRefreshLabel:"Auto-Refresh Balances",autoRefreshDescription:"When enabled, balances are refreshed automatically when you open the panel.",refreshIntervalLabel:"Refresh Interval",refreshIntervalDescription:"Balances will refresh if more than this interval has passed since the last update.",intervalImmediate:"Immediately",interval5Min:"5 Minutes",interval15Min:"15 Minutes",interval30Min:"30 Minutes",interval1Hour:"1 Hour",interval1Day:"1 Day",immediateConfirmTitle:"\u26A0\uFE0F Warning",immediateConfirmMessage:"The 'Immediately' option is not recommended if you have more than 5 accounts, as it may cause account bans due to excessive requests. Are you sure you want to enable this option?",immediateConfirmYes:"Yes, Enable",immediateConfirmCancel:"Cancel",notAntigravityTitle:"Antigravity Required",notAntigravityMessage:"This extension is designed to work exclusively with the Antigravity code editor. It cannot function with other editors.",downloadAntigravity:"Download Antigravity"},service:{generatingDeviceProfile:"Generating device profile...",accountAddedErrorBalance:"Account {{email}} added, but fetching balance failed. Will retry later.",accountAddedSuccess:"Account {{email}} added successfully. Balances: [{{balances}}]",accountAddError:"Error adding account: {{error}}",missingLoginData:"Login data for {{email}} is missing. Please remove and add it again.",sessionExpiredFailed:"Session for {{email}} expired and failed to renew. Please re-authenticate.",refreshInProgress:"\u23F3 Balance refresh is already in progress...",refreshCooldown:"\u23F3 Please wait {{seconds}} seconds before refreshing again.",accountRemoved:"Account {{email}} and all its data removed successfully.",switchFailed:"Failed to switch to account {{email}}. Please check errors and try again.",reAuthSuccess:"\u2705 Updated the Google login for {{email}}. Antigravity availability is shown in the panel.",reAuthFailed:"\u274C Re-authentication failed for {{email}}: {{error}}",reAuthEmailMismatch:"The signed-in account ({{actual}}) does not match the expected account ({{expected}}). Please sign in with the correct Google account.",checkingSavedLogin:"Checking the saved login for {{email}}\u2026",permissionsRequired:"The saved login for {{email}} lacks permissions required by Antigravity. Click this account's Update permissions button, then activate it.",loginCheckFailed:"Could not check the saved login for {{email}}. Check your network connection and try again. {{error}}",accountVerificationRequired:"The saved login for {{email}} is valid, but Google requires verification of its Antigravity eligibility. Click Verify account, then check availability before activating.",accountNotEligible:"{{email}} is currently unavailable in Antigravity. {{reason}}",eligibilityUnknown:"Could not confirm Antigravity eligibility for {{email}}. Complete the initial sign-in in the official interface, then check availability.",completeAccountVerification:"Complete Google's official account verification using {{email}}, then return and click Check availability.",accountEligibilityReady:"{{email}} is confirmed eligible for Antigravity and can now be activated."},stateDb:{outdatedAntigravity:`Installed Antigravity version is older than {{minVersion}} and not supported.
Please update Antigravity to version {{minVersion}} or newer to use account switching.`,dbNotFound:`Antigravity database not found.
Make sure you have launched Antigravity and logged in at least once.`,injectionFailed:`Failed to inject data into database: {{error}}
Try closing all other Antigravity windows and try again.`,reloadPrompt:"All Antigravity windows will save files and exit, then restart automatically. Success is reported only after the actual signed-in account is verified.",switchInProgress:"An account switch is in progress. Please wait for Antigravity to restart.",switchScheduled:"Switching to {{email}}. Antigravity will restart\u2026",switchVerified:"Antigravity is confirmed to be using {{email}}.",switchVerificationFailed:"Could not confirm the switch to {{email}}. Actual account: {{actual}}. {{error}}",permissionsSignOut:"Antigravity signed out because the saved Google permissions are outdated. Re-sign in to this account in AG Multi, accept the requested permissions, then switch again."},oauth:{timeout:"Authentication timeout. Please try again.",authFailedTitle:"Authentication Failed",authFailedDetail:"An error occurred during authentication: {{error}}",authSuccessTitle:"Authentication Successful",authSuccessDetail:"The account has been successfully linked to the Antigravity extension. You can close this window and return to the editor.",noPorts:"No available ports to run local authentication server.",closeWindow:"Close Window"},authService:{noRefreshToken:"Refresh Token not received. Please try again and accept all permissions.",noEmail:"Email not retrieved. Please check permissions.",missingPermissions:"Google did not grant the permissions required by Antigravity. Re-sign in and accept all requested permissions before switching."},extension:{noAccountsToSwitch:"No accounts registered. Please add an account first.",selectAccountToSwitch:"Select the account you want to switch to"},switchPrompt:{title:"Switch to {{email}} and restart Antigravity?",detail:"Save files and restart, then verify the account Antigravity actually uses.",actionYes:"Switch and Restart",actionNo:"Later"},theme:{darkMode:"Dark Mode",lightMode:"Light Mode"}};var nt={common:{appName:"AG Multi",loading:"\u52A0\u8F7D\u4E2D...",error:"\u9519\u8BEF",success:"\u6210\u529F",confirm:"\u786E\u8BA4",cancel:"\u53D6\u6D88",save:"\u4FDD\u5B58",delete:"\u5220\u9664",edit:"\u7F16\u8F91",refresh:"\u5237\u65B0",close:"\u5173\u95ED",yes:"\u662F",no:"\u5426",ok:"\u786E\u5B9A",back:"\u8FD4\u56DE",next:"\u4E0B\u4E00\u6B65",settings:"\u8BBE\u7F6E",search:"\u641C\u7D22...",noResults:"\u672A\u627E\u5230\u7ED3\u679C",retry:"\u91CD\u8BD5"},commands:{openPanel:{placeholder:"\u8D26\u6237\u7BA1\u7406\u5668\u9762\u677F\u5373\u5C06\u63A8\u51FA\u3002"},addAccount:{placeholder:"\u6DFB\u52A0\u8D26\u6237\u6D41\u7A0B\u5373\u5C06\u63A8\u51FA\u3002"},switchAccount:{placeholder:"\u5207\u6362\u8D26\u6237\u6D41\u7A0B\u5373\u5C06\u63A8\u51FA\u3002"},refreshBalances:{placeholder:"\u4F59\u989D\u5237\u65B0\u529F\u80FD\u5373\u5C06\u63A8\u51FA\u3002"},setLanguage:{placeholder:"\u9009\u62E9\u663E\u793A\u8BED\u8A00"}},accounts:{title:"\u8D26\u6237",addButton:"\u6DFB\u52A0\u8D26\u6237",removeButton:"\u79FB\u9664\u8D26\u6237",switchButton:"\u5207\u6362",refreshButton:"\u5237\u65B0",settingsButton:"\u8BBE\u7F6E",noAccounts:"\u5C1A\u672A\u6DFB\u52A0\u4EFB\u4F55\u8D26\u6237",addFirstAccount:"\u6DFB\u52A0\u60A8\u7684\u7B2C\u4E00\u4E2A\u8D26\u6237\u4EE5\u5F00\u59CB\u4F7F\u7528",active:"\u6FC0\u6D3B",inactive:"\u672A\u6FC0\u6D3B",expired:"\u5DF2\u8FC7\u671F",blocked:"\u6682\u65F6\u9501\u5B9A",alias:{title:"\u8D26\u6237\u522B\u540D",placeholder:"\u8F93\u5165\u6B64\u8D26\u6237\u7684\u6635\u79F0",save:"\u4FDD\u5B58\u522B\u540D"},confirmDelete:"\u60A8\u786E\u5B9A\u8981\u79FB\u9664\u6B64\u8D26\u6237\u5417\uFF1F",deleteWarning:"\u8FD9\u5C06\u6C38\u4E45\u79FB\u9664\u8BE5\u8D26\u6237\u53CA\u5176\u5B58\u50A8\u7684\u4EE4\u724C\u3002",balance:"{{amount}} \u79EF\u5206",balanceOf:"{{amount}} / {{total}} \u79EF\u5206",plan:{free:"\u514D\u8D39\u7248",premium:"AI \u9AD8\u7EA7\u7248",ultra:"AI \u8D85\u7EA7\u7248",unknown:"\u672A\u77E5\u65B9\u6848"},status:{active:"\u6709\u6548",lowBalance:"\u4F59\u989D\u4E0D\u8DB3",depleted:"\u79EF\u5206\u8017\u5C3D",expired:"\u4EE4\u724C\u8FC7\u671F",error:"\u8FDE\u63A5\u9519\u8BEF"},sort:{byBalance:"\u6309\u4F59\u989D\u6392\u5E8F",byDate:"\u6309\u6DFB\u52A0\u65E5\u671F\u6392\u5E8F",byName:"\u6309\u5B57\u6BCD\u987A\u5E8F\u6392\u5E8F"},noExportAccounts:"\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u8D26\u6237\u3002",preparingExport:"\u6B63\u5728\u51C6\u5907\u5BFC\u51FA\u6570\u636E...",noValidExportData:"\u672A\u627E\u5230\u6709\u6548\u7684\u5BFC\u51FA\u6570\u636E\u3002",saveBackup:"\u4FDD\u5B58\u5907\u4EFD",exportSuccess:"\u2705 \u5DF2\u6210\u529F\u5BFC\u51FA {{count}} \u4E2A\u8D26\u6237\uFF08\u5DF2\u52A0\u5BC6\uFF09\u3002",exportFailed:"\u274C \u5BFC\u51FA\u5931\u8D25: {{error}}",exportPasswordPrompt:"\u8BBE\u7F6E\u5BC6\u7801\u4EE5\u4FDD\u62A4\u6B64\u5907\u4EFD\uFF08\u81F3\u5C11 6 \u4E2A\u5B57\u7B26\uFF09",exportPasswordPlaceholder:"\u8F93\u5165\u5907\u4EFD\u5BC6\u7801",exportPasswordConfirm:"\u786E\u8BA4\u5907\u4EFD\u5BC6\u7801",passwordTooShort:"\u5BC6\u7801\u957F\u5EA6\u5FC5\u987B\u81F3\u5C11\u4E3A 6 \u4E2A\u5B57\u7B26",passwordMismatch:"\u274C \u5BC6\u7801\u4E0D\u5339\u914D\u3002\u5BFC\u51FA\u5DF2\u53D6\u6D88\u3002",importPasswordPrompt:"\u8F93\u5165\u7528\u4E8E\u52A0\u5BC6\u6B64\u5907\u4EFD\u7684\u5BC6\u7801",importPasswordPlaceholder:"\u8F93\u5165\u5907\u4EFD\u5BC6\u7801",wrongPassword:"\u274C \u5BC6\u7801\u9519\u8BEF\u6216\u6587\u4EF6\u635F\u574F\u3002\u8BF7\u91CD\u8BD5\u3002",legacyFormatWarning:"\u26A0\uFE0F \u6B64\u5907\u4EFD\u4F7F\u7528\u8F83\u65E7\u7684\u672A\u52A0\u5BC6\u683C\u5F0F\u3002\u4E3A\u4E86\u66F4\u597D\u7684\u5B89\u5168\u6027\uFF0C\u8BF7\u8003\u8651\u4F7F\u7528\u65B0\u7684\u52A0\u5BC6\u683C\u5F0F\u91CD\u65B0\u5BFC\u51FA\u3002",selectBackup:"\u9009\u62E9\u5907\u4EFD\u6587\u4EF6",verifyingFile:"\u6B63\u5728\u9A8C\u8BC1\u6587\u4EF6...",invalidFile:"\u274C \u9009\u62E9\u7684\u6587\u4EF6\u65E0\u6548\u6216\u5DF2\u635F\u574F\u3002",noBackupData:"\u274C \u6587\u4EF6\u4E0D\u5305\u542B\u6709\u6548\u7684\u5907\u4EFD\u6570\u636E\u3002",incompleteAccount:"\u274C {{email}} \u7684\u8D26\u6237\u6570\u636E\u4E0D\u5B8C\u6574\u3002",importingAccounts:"\u6B63\u5728\u5BFC\u5165\u8D26\u6237...",importSuccess:"\u2705 \u5DF2\u6210\u529F\u5BFC\u5165 {{count}} \u4E2A\u8D26\u6237\u3002",importSkipped:`
\u23ED\uFE0F \u5DF2\u8DF3\u8FC7 {{count}} \u4E2A\u8D26\u6237\uFF08\u5DF2\u5B58\u5728\uFF09\u3002`,importFailed:"\u274C \u5BFC\u5165\u5931\u8D25: {{error}}",confirmSwitch:`\u60A8\u786E\u5B9A\u8981\u6FC0\u6D3B\u4EE5\u4E0B\u8D26\u6237\u5417\uFF1F
{{email}}`,refreshingBalances:"\u6B63\u5728\u5237\u65B0\u4F59\u989D...",refreshingAccount:"\u6B63\u5728\u5237\u65B0",refreshSuccess:"\u2705 \u6240\u6709\u4F59\u989D\u5237\u65B0\u6210\u529F\u3002",cancelRefresh:"\u53D6\u6D88",refreshCancelled:"\u5237\u65B0\u5DF2\u53D6\u6D88\u3002",cancellingRefresh:"\u6B63\u5728\u53D6\u6D88...",confirmCancelTitle:"\u53D6\u6D88\u5237\u65B0\uFF1F",confirmCancelMessage:"\u60A8\u786E\u5B9A\u8981\u505C\u6B62\u66F4\u65B0\u4F59\u989D\u5417\uFF1F",confirmCancelYes:"\u662F\u7684\uFF0C\u505C\u6B62",confirmCancelNo:"\u7EE7\u7EED",models:"\u6A21\u578B",availableModels:"\u53EF\u7528\u6A21\u578B ({{count}})",activate:"\u6FC0\u6D3B",remove:"\u79FB\u9664",reAuthenticate:"\u91CD\u65B0\u767B\u5F55",completeAuthorization:"\u8865\u5145\u6388\u6743",verifyAccount:"\u9A8C\u8BC1\u8D26\u6237",checkEligibility:"\u68C0\u67E5\u53EF\u7528\u72B6\u6001",verificationRequired:"\u9700\u9A8C\u8BC1",ineligible:"\u6682\u4E0D\u53EF\u7528",verificationBanner:"Google \u5DF2\u6388\u4E88\u767B\u5F55\u6743\u9650\uFF0C\u4F46\u8FD8\u8981\u6C42\u9A8C\u8BC1\u6B64\u8D26\u6237\u7684 Antigravity \u4F7F\u7528\u8D44\u683C\u3002\u9A8C\u8BC1\u5B8C\u6210\u540E\u68C0\u67E5\u53EF\u7528\u72B6\u6001\uFF0C\u518D\u6FC0\u6D3B\u3002",permissionsRequired:"\u9700\u6388\u6743",permissionsBanner:"\u5DF2\u4FDD\u5B58\u6B64\u8D26\u6237\u7684\u767B\u5F55\u4FE1\u606F\u3002\u6FC0\u6D3B\u524D\u8FD8\u9700\u8865\u5145\u65B0\u7248 Antigravity \u6240\u9700\u6743\u9650\uFF0C\u5B8C\u6210\u540E\u5373\u53EF\u76F4\u63A5\u5207\u6362\u3002",expiredBanner:"\u4F1A\u8BDD\u5DF2\u8FC7\u671F\u3002\u8BF7\u91CD\u65B0\u767B\u5F55\u4EE5\u6062\u590D\u8BBF\u95EE\u3002",noAvailableModels:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",preferred:"\u9996\u9009",noAccountsRegistered:"\u5C1A\u672A\u6CE8\u518C\u4EFB\u4F55\u8D26\u6237\u3002",addNewAccount:"\u2795 \u6DFB\u52A0\u65B0\u8D26\u6237",more:"\u66F4\u591A",exportAccounts:"\u5BFC\u51FA\u8D26\u6237",importAccounts:"\u5BFC\u5165\u8D26\u6237",settings:"\u8BBE\u7F6E",searchPlaceholder:"\u6309\u540D\u79F0\u6216\u90AE\u7BB1\u641C\u7D22...",noSearchResults:"\u6CA1\u6709\u5339\u914D\u60A8\u641C\u7D22\u7684\u8D26\u6237\u3002"},statusBar:{noAccount:"\u65E0\u8D26\u6237",credits:"{{amount}} \u79EF\u5206",tooltip:"\u70B9\u51FB\u5207\u6362\u8D26\u6237"},notifications:{lowBalance:"\u26A0\uFE0F {{email}} \u4F59\u989D\u4E0D\u8DB3: \u5269\u4F59 {{amount}} \u79EF\u5206",depleted:"\u{1F534} {{email}} \u79EF\u5206\u5DF2\u8017\u5C3D\uFF01\u6B63\u5728\u5207\u6362\u5230\u4E0B\u4E00\u4E2A\u8D26\u6237...",switched:"\u2705 \u5DF2\u5207\u6362\u5230 {{email}} ({{amount}} \u79EF\u5206)",tokenExpired:"\u{1F511} {{email}} \u4EE4\u724C\u5DF2\u8FC7\u671F\u3002\u8BF7\u91CD\u65B0\u8BA4\u8BC1\u3002",connectionError:"\u274C \u65E0\u6CD5\u8FDE\u63A5\u5230 {{email}}",refreshComplete:"\u2705 \u6240\u6709\u4F59\u989D\u5DF2\u5237\u65B0",refreshFailed:"\u26A0\uFE0F {{count}} \u4E2A\u8D26\u6237\u7684\u989D\u5EA6\u672A\u80FD\u5B8C\u6574\u540C\u6B65\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002"},auth:{signingIn:"\u6B63\u5728\u901A\u8FC7 Google \u767B\u5F55...",waitingForBrowser:"\u6B63\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u8BA4\u8BC1...",authSuccess:"\u8BA4\u8BC1\u6210\u529F\uFF01",authFailed:"\u8BA4\u8BC1\u5931\u8D25\u3002\u8BF7\u91CD\u8BD5\u3002",browserOpened:"\u5DF2\u6253\u5F00\u6D4F\u89C8\u5668\u7A97\u53E3\u8FDB\u884C\u767B\u5F55\u3002",reAuthenticating:"\u6B63\u5728\u91CD\u65B0\u8BA4\u8BC1 {{email}}..."},settings:{title:"\u8BBE\u7F6E",refreshInterval:{label:"\u5237\u65B0\u95F4\u9694",description:"\u5237\u65B0\u4F59\u989D\u6570\u636E\u7684\u9891\u7387\uFF08\u4EE5\u5206\u949F\u4E3A\u5355\u4F4D\uFF09"},autoRefresh:{label:"\u81EA\u52A8\u5237\u65B0",description:"\u6253\u5F00\u9762\u677F\u65F6\u81EA\u52A8\u5237\u65B0\u4F59\u989D"},lowCreditThreshold:{label:"\u4F4E\u79EF\u5206\u9608\u503C",description:"\u5F53\u79EF\u5206\u4F4E\u4E8E\u6B64\u503C\u65F6\u53D1\u51FA\u8B66\u544A"},language:{label:"\u8BED\u8A00",description:"\u6269\u5C55\u7A0B\u5E8F\u7684\u663E\u793A\u8BED\u8A00"},export:"\u5BFC\u51FA\u8BBE\u7F6E",import:"\u5BFC\u5165\u8BBE\u7F6E"},webview:{unspecified:"\u672A\u6307\u5B9A",availableNow:"\u73B0\u5728\u53EF\u7528",renewsInDaysMins:"{{days}}\u5929 {{mins}}\u5206\u540E\u66F4\u65B0",renewsInDaysHoursMins:"{{days}}\u5929 {{hours}}\u5C0F\u65F6 {{mins}}\u5206\u540E\u66F4\u65B0",renewsInHoursMins:"{{hours}}\u5C0F\u65F6 {{mins}}\u5206\u540E\u66F4\u65B0",selectThisModel:"\u9009\u62E9\u6B64\u6A21\u578B",veryLowBalance:"\u4F59\u989D\u975E\u5E38\u4F4E",showAvailableModels:"\u663E\u793A\u53EF\u7528\u6A21\u578B",activatePreferredModel:"\u6FC0\u6D3B\u6B64\u9996\u9009\u6A21\u578B",preferredModelSort:"\u9996\u9009\u6392\u5E8F\u6A21\u578B",noSelectionDefault:"\u65E0\uFF08\u9ED8\u8BA4\u6392\u5E8F\uFF09",sortExplanation:"\u8D26\u6237\u5C06\u4F18\u5148\u6839\u636E\u6B64\u6A21\u578B\u7684\u4F59\u989D\u8FDB\u884C\u6392\u5E8F\u3002",loginRequired:"\u767B\u5F55\u8D26\u6237\u4EE5\u542F\u7528\u6B64\u9009\u9879",activating:"\u6B63\u5728\u6FC0\u6D3B...",checkingLogin:"\u68C0\u67E5\u767B\u5F55\u4FE1\u606F\u2026",authorizing:"\u7B49\u5F85\u6388\u6743\u2026",language:"\u8BED\u8A00",languageAuto:"\u81EA\u52A8\uFF08\u7CFB\u7EDF\u9ED8\u8BA4\uFF09",autoRefreshLabel:"\u81EA\u52A8\u5237\u65B0\u4F59\u989D",autoRefreshDescription:"\u542F\u7528\u540E\uFF0C\u6253\u5F00\u9762\u677F\u65F6\u5C06\u81EA\u52A8\u5237\u65B0\u4F59\u989D\u3002",refreshIntervalLabel:"\u5237\u65B0\u95F4\u9694",refreshIntervalDescription:"\u5982\u679C\u8DDD\u79BB\u4E0A\u6B21\u66F4\u65B0\u8D85\u8FC7\u6B64\u95F4\u9694\uFF0C\u4F59\u989D\u5C06\u81EA\u52A8\u5237\u65B0\u3002",intervalImmediate:"\u7ACB\u5373",interval5Min:"5 \u5206\u949F",interval15Min:"15 \u5206\u949F",interval30Min:"30 \u5206\u949F",interval1Hour:"1 \u5C0F\u65F6",interval1Day:"1 \u5929",immediateConfirmTitle:"\u26A0\uFE0F \u8B66\u544A",immediateConfirmMessage:"\u5982\u679C\u60A8\u62E5\u6709 5 \u4E2A\u4EE5\u4E0A\u8D26\u6237\uFF0C\u4E0D\u5EFA\u8BAE\u9009\u62E9\u201C\u7ACB\u5373\u201D\u9009\u9879\uFF0C\u56E0\u4E3A\u8FC7\u591A\u7684\u8BF7\u6C42\u53EF\u80FD\u4F1A\u5BFC\u81F4\u8D26\u6237\u88AB\u7981\u3002\u60A8\u786E\u5B9A\u8981\u542F\u7528\u6B64\u9009\u9879\u5417\uFF1F",immediateConfirmYes:"\u662F\u7684\uFF0C\u542F\u7528",immediateConfirmCancel:"\u53D6\u6D88",notAntigravityTitle:"\u9700\u8981 Antigravity",notAntigravityMessage:"\u6B64\u6269\u5C55\u7A0B\u5E8F\u4E13\u4E3A Antigravity \u4EE3\u7801\u7F16\u8F91\u5668\u8BBE\u8BA1\u3002\u5B83\u65E0\u6CD5\u5728\u5176\u4ED6\u7F16\u8F91\u5668\u4E2D\u8FD0\u884C\u3002",downloadAntigravity:"\u4E0B\u8F7D Antigravity"},service:{generatingDeviceProfile:"\u6B63\u5728\u751F\u6210\u8BBE\u5907\u914D\u7F6E\u6587\u4EF6...",accountAddedErrorBalance:"\u5DF2\u6DFB\u52A0\u8D26\u6237 {{email}}\uFF0C\u4F46\u83B7\u53D6\u4F59\u989D\u5931\u8D25\u3002\u7A0D\u540E\u5C06\u91CD\u8BD5\u3002",accountAddedSuccess:"\u8D26\u6237 {{email}} \u6DFB\u52A0\u6210\u529F\u3002\u4F59\u989D: [{{balances}}]",accountAddError:"\u6DFB\u52A0\u8D26\u6237\u65F6\u51FA\u9519: {{error}}",missingLoginData:"\u7F3A\u5C11 {{email}} \u7684\u767B\u5F55\u6570\u636E\u3002\u8BF7\u79FB\u9664\u5E76\u91CD\u65B0\u6DFB\u52A0\u3002",sessionExpiredFailed:"{{email}} \u7684\u4F1A\u8BDD\u5DF2\u8FC7\u671F\u4E14\u7EED\u8BA2\u5931\u8D25\u3002\u8BF7\u91CD\u65B0\u8BA4\u8BC1\u3002",refreshInProgress:"\u23F3 \u4F59\u989D\u5237\u65B0\u6B63\u5728\u8FDB\u884C\u4E2D...",refreshCooldown:"\u23F3 \u8BF7\u7B49\u5F85 {{seconds}} \u79D2\u540E\u518D\u5237\u65B0\u3002",accountRemoved:"\u8D26\u6237 {{email}} \u53CA\u5176\u6240\u6709\u6570\u636E\u5DF2\u6210\u529F\u79FB\u9664\u3002",switchFailed:"\u65E0\u6CD5\u5207\u6362\u5230\u8D26\u6237 {{email}}\u3002\u8BF7\u68C0\u67E5\u9519\u8BEF\u5E76\u91CD\u8BD5\u3002",reAuthSuccess:"\u2705 \u5DF2\u66F4\u65B0 {{email}} \u7684 Google \u767B\u5F55\u6388\u6743\uFF0CAntigravity \u53EF\u7528\u72B6\u6001\u5C06\u5728\u9762\u677F\u663E\u793A\u3002",reAuthFailed:"\u274C {{email}} \u91CD\u65B0\u8BA4\u8BC1\u5931\u8D25: {{error}}",reAuthEmailMismatch:"\u767B\u5F55\u7684\u8D26\u6237 ({{actual}}) \u4E0E\u9884\u671F\u8D26\u6237 ({{expected}}) \u4E0D\u7B26\u3002\u8BF7\u4F7F\u7528\u6B63\u786E\u7684 Google \u8D26\u6237\u767B\u5F55\u3002",checkingSavedLogin:"\u6B63\u5728\u68C0\u67E5 {{email}} \u7684\u5DF2\u4FDD\u5B58\u767B\u5F55\u4FE1\u606F\u2026",permissionsRequired:"{{email}} \u7684\u5DF2\u4FDD\u5B58\u6388\u6743\u7F3A\u5C11\u65B0\u7248 Antigravity \u6240\u9700\u6743\u9650\u3002\u8BF7\u70B9\u51FB\u8BE5\u8D26\u6237\u7684\u201C\u8865\u5145\u6388\u6743\u201D\uFF0C\u5B8C\u6210\u540E\u518D\u6FC0\u6D3B\u3002",loginCheckFailed:"\u65E0\u6CD5\u68C0\u67E5 {{email}} \u7684\u767B\u5F55\u4FE1\u606F\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002{{error}}",accountVerificationRequired:"{{email}} \u7684\u767B\u5F55\u6388\u6743\u6709\u6548\uFF0C\u4F46 Google \u8981\u6C42\u8FDB\u4E00\u6B65\u9A8C\u8BC1\u5176 Antigravity \u4F7F\u7528\u8D44\u683C\u3002\u8BF7\u70B9\u51FB\u201C\u9A8C\u8BC1\u8D26\u6237\u201D\uFF0C\u5B8C\u6210\u540E\u68C0\u67E5\u53EF\u7528\u72B6\u6001\u518D\u6FC0\u6D3B\u3002",accountNotEligible:"{{email}} \u5F53\u524D\u65E0\u6CD5\u4F7F\u7528 Antigravity\u3002{{reason}}",eligibilityUnknown:"\u5C1A\u672A\u786E\u8BA4 {{email}} \u7684 Antigravity \u4F7F\u7528\u8D44\u683C\u3002\u8BF7\u5148\u5728\u5B98\u65B9\u754C\u9762\u5B8C\u6210\u9996\u6B21\u767B\u5F55\uFF0C\u7136\u540E\u68C0\u67E5\u53EF\u7528\u72B6\u6001\u3002",completeAccountVerification:"\u8BF7\u4F7F\u7528 {{email}} \u5B8C\u6210 Google \u5B98\u65B9\u8D26\u6237\u9A8C\u8BC1\uFF1B\u5B8C\u6210\u540E\u8FD4\u56DE\u63D2\u4EF6\uFF0C\u70B9\u51FB\u201C\u68C0\u67E5\u53EF\u7528\u72B6\u6001\u201D\u3002",accountEligibilityReady:"\u5DF2\u786E\u8BA4 {{email}} \u53EF\u4F7F\u7528 Antigravity\uFF0C\u73B0\u5728\u53EF\u4EE5\u6FC0\u6D3B\u3002"},stateDb:{outdatedAntigravity:`\u5B89\u88C5\u7684 Antigravity \u7248\u672C\u4F4E\u4E8E {{minVersion}}\uFF0C\u4E0D\u53D7\u652F\u6301\u3002
\u8BF7\u5C06 Antigravity \u66F4\u65B0\u5230\u7248\u672C {{minVersion}} \u6216\u66F4\u9AD8\u7248\u672C\u4EE5\u4F7F\u7528\u8D26\u6237\u5207\u6362\u529F\u80FD\u3002`,dbNotFound:`\u672A\u627E\u5230 Antigravity \u6570\u636E\u5E93\u3002
\u8BF7\u786E\u4FDD\u60A8\u5DF2\u542F\u52A8 Antigravity \u5E76\u81F3\u5C11\u767B\u5F55\u8FC7\u4E00\u6B21\u3002`,injectionFailed:`\u65E0\u6CD5\u5411\u6570\u636E\u5E93\u6CE8\u5165\u6570\u636E: {{error}}
\u8BF7\u5C1D\u8BD5\u5173\u95ED\u6240\u6709\u5176\u4ED6 Antigravity \u7A97\u53E3\u5E76\u91CD\u8BD5\u3002`,reloadPrompt:"\u6240\u6709 Antigravity \u7A97\u53E3\u5C06\u4FDD\u5B58\u6587\u4EF6\u5E76\u9000\u51FA\uFF0C\u968F\u540E\u81EA\u52A8\u91CD\u542F\u3002\u53EA\u6709\u91CD\u542F\u540E\u786E\u8BA4\u5B9E\u9645\u767B\u5F55\u8D26\u6237\uFF0C\u624D\u4F1A\u63D0\u793A\u5207\u6362\u6210\u529F\u3002",switchInProgress:"\u8D26\u6237\u5207\u6362\u6B63\u5728\u8FDB\u884C\uFF0C\u8BF7\u7B49\u5F85 Antigravity \u91CD\u542F\u3002",switchScheduled:"\u6B63\u5728\u5207\u6362\u5230\u8D26\u6237 {{email}}\uFF0CAntigravity \u5373\u5C06\u91CD\u542F\u2026",switchVerified:"\u5DF2\u786E\u8BA4 Antigravity \u6B63\u5728\u4F7F\u7528\u8D26\u6237 {{email}}\u3002",switchVerificationFailed:"\u672A\u80FD\u786E\u8BA4\u5207\u6362\u5230\u8D26\u6237 {{email}}\u3002\u5B9E\u9645\u8D26\u6237\uFF1A{{actual}}\u3002{{error}}",permissionsSignOut:"Antigravity \u56E0\u65E7\u7248 Google \u6388\u6743\u7F3A\u5C11\u6240\u9700\u6743\u9650\u800C\u9000\u51FA\u767B\u5F55\u3002\u8BF7\u5728 AG Multi \u4E2D\u91CD\u65B0\u767B\u5F55\u6B64\u8D26\u6237\u5E76\u63A5\u53D7\u6240\u9700\u6743\u9650\uFF0C\u7136\u540E\u518D\u6B21\u5207\u6362\u3002"},oauth:{timeout:"\u8BA4\u8BC1\u8D85\u65F6\u3002\u8BF7\u91CD\u8BD5\u3002",authFailedTitle:"\u8BA4\u8BC1\u5931\u8D25",authFailedDetail:"\u8BA4\u8BC1\u8FC7\u7A0B\u4E2D\u51FA\u9519: {{error}}",authSuccessTitle:"\u8BA4\u8BC1\u6210\u529F",authSuccessDetail:"\u8D26\u6237\u5DF2\u6210\u529F\u5173\u8054\u5230 Antigravity \u6269\u5C55\u7A0B\u5E8F\u3002\u60A8\u53EF\u4EE5\u5173\u95ED\u6B64\u7A97\u53E3\u5E76\u8FD4\u56DE\u7F16\u8F91\u5668\u3002",noPorts:"\u6CA1\u6709\u53EF\u7528\u7AEF\u53E3\u7528\u4E8E\u8FD0\u884C\u672C\u5730\u8BA4\u8BC1\u670D\u52A1\u5668\u3002",closeWindow:"\u5173\u95ED\u7A97\u53E3"},authService:{noRefreshToken:"\u672A\u6536\u5230\u5237\u65B0\u4EE4\u724C\u3002\u8BF7\u91CD\u8BD5\u5E76\u63A5\u53D7\u6240\u6709\u6743\u9650\u3002",noEmail:"\u672A\u83B7\u53D6\u5230\u90AE\u7BB1\u3002\u8BF7\u68C0\u67E5\u6743\u9650\u3002",missingPermissions:"Google \u672A\u6388\u4E88 Antigravity \u6240\u9700\u7684\u6743\u9650\u3002\u8BF7\u91CD\u65B0\u767B\u5F55\u5E76\u63A5\u53D7\u5168\u90E8\u6240\u9700\u6743\u9650\u540E\u518D\u5207\u6362\u3002"},extension:{noAccountsToSwitch:"\u672A\u6CE8\u518C\u4EFB\u4F55\u8D26\u6237\u3002\u8BF7\u5148\u6DFB\u52A0\u8D26\u6237\u3002",selectAccountToSwitch:"\u9009\u62E9\u60A8\u8981\u5207\u6362\u5230\u7684\u8D26\u6237"},switchPrompt:{title:"\u5207\u6362\u5230\u8D26\u6237 {{email}} \u5E76\u91CD\u542F Antigravity\uFF1F",detail:"\u4FDD\u5B58\u6587\u4EF6\u5E76\u91CD\u542F\u540E\uFF0C\u5C06\u9A8C\u8BC1 Antigravity \u5B9E\u9645\u4F7F\u7528\u7684\u8D26\u6237\u3002",actionYes:"\u5207\u6362\u5E76\u91CD\u542F",actionNo:"\u7A0D\u540E"},theme:{darkMode:"\u6DF1\u8272\u6A21\u5F0F",lightMode:"\u6D45\u8272\u6A21\u5F0F"}};var m=class s{static instance;currentLocale="en";locales=new Map;flatCache=new Map;constructor(){this.registerBuiltInLocales()}static getInstance(){return s.instance||(s.instance=new s),s.instance}setLocale(e){this.locales.has(e)||(p.getInstance().warn(`Locale '${e}' not found, falling back to 'en'`),e="en"),this.currentLocale=e}getLocale(){return this.currentLocale}getLocaleInfo(){return this.locales.get(this.currentLocale).info}getAvailableLocales(){return Array.from(this.locales.values()).map(e=>e.info)}t(e,t){let i=this.getFlatTranslations(this.currentLocale)[e];if(i===void 0&&(this.currentLocale!=="en"&&(i=this.getFlatTranslations("en")[e]),i===void 0))return p.getInstance().warn(`Missing translation key: '${e}' for locale '${this.currentLocale}'`),e;if(t)for(let[n,o]of Object.entries(t))i=i.replace(new RegExp(`\\{\\{${n}\\}\\}`,"g"),String(o));return i}registerLocale(e,t){this.locales.set(e.code,{info:e,translations:t}),this.flatCache.delete(e.code),p.getInstance().info(`Locale registered: ${e.code} (${e.name})`)}isRtl(){return this.getLocaleInfo().dir==="rtl"}getFlatTranslations(e){if(this.flatCache.has(e))return this.flatCache.get(e);let t=this.locales.get(e);if(!t)return{};let r=this.flattenObject(t.translations);return this.flatCache.set(e,r),r}flattenObject(e,t=""){let r={};for(let[i,n]of Object.entries(e)){let o=t?`${t}.${i}`:i;typeof n=="string"?r[o]=n:Object.assign(r,this.flattenObject(n,o))}return r}registerBuiltInLocales(){this.registerLocale({code:"en",name:"English",dir:"ltr"},rt),this.registerLocale({code:"zh-CN",name:"\u7B80\u4F53\u4E2D\u6587",dir:"ltr"},nt)}};var it=x(require("vscode")),Yt="agMulti",G=class s{static instance;context=null;constructor(){}static getInstance(){return s.instance||(s.instance=new s),s.instance}initialize(e){this.context=e}getLanguage(){return this.getConfig().get("language","auto")}isAutoRefreshEnabled(){return this.getConfig().get("autoRefreshEnabled",!0)}getRefreshIntervalMinutes(){return this.getConfig().get("refreshIntervalMinutes",15)}getLowCreditThreshold(){return this.getConfig().get("lowCreditThreshold",100)}getContext(){if(!this.context)throw new Error("ExtensionConfig not initialized. Call initialize() first.");return this.context}getConfig(){return it.workspace.getConfiguration(Yt)}};var ke=x(require("vscode"));H();var st=x(require("http")),ct=x(require("url"));H();var xe=class{server=null;currentPort=null;async start(){return this.server=st.createServer(),this.currentPort=await this.listenOnAvailablePort(T.PORTS,0),p.getInstance().info(`OAuth Server started successfully on port ${this.currentPort}`),this.currentPort}async waitForAuthCode(e=5*60*1e3){let t=m.getInstance();if(!this.server)throw new Error("OAuth Server has not been started.");return new Promise((r,i)=>{let n,o=()=>{n&&clearTimeout(n),this.server&&(this.server.close(),this.server=null)};n=setTimeout(()=>{o(),i(new Error(t.t("oauth.timeout")))},e),this.server.on("request",(a,c)=>{let l=ct.parse(a.url||"",!0);if(l.pathname===T.REDIRECT_PATH){let d=l.query.code,g=l.query.error;if(g){c.writeHead(400,{"Content-Type":"text/html; charset=utf-8"}),c.end(this.getHtmlResponse(t.t("oauth.authFailedTitle"),t.t("oauth.authFailedDetail",{error:g}),!1)),o(),i(new Error(`OAuth Error: ${g}`));return}if(d){c.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),c.end(this.getHtmlResponse(t.t("oauth.authSuccessTitle"),t.t("oauth.authSuccessDetail"),!0)),o(),r(d);return}}else c.writeHead(404),c.end()})})}listenOnAvailablePort(e,t){return new Promise((r,i)=>{if(t>=e.length){let o=m.getInstance();return i(new Error(o.t("oauth.noPorts")))}let n=e[t];this.server.once("error",o=>{o.code==="EADDRINUSE"?(p.getInstance().warn(`Port ${n} is in use, trying next port...`),r(this.listenOnAvailablePort(e,t+1))):i(o)}),this.server.listen(n,"127.0.0.1",()=>{this.server.removeAllListeners("error"),r(n)})})}getHtmlResponse(e,t,r){let i=r?"#22c55e":"#ef4444",n=r?"\u2705":"\u274C";return`
      <!DOCTYPE html>
      <html lang="${m.getInstance().getLocale()}" dir="${m.getInstance().isRtl()?"rtl":"ltr"}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AG Multi - Authentication</title>
        <style>
          body {
            background-color: #110c18;
            color: #faf5ff;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            padding: 20px;
            box-sizing: border-box;
          }
          .container {
            background-color: #1e152a;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5), 0 0 15px rgba(107, 33, 168, 0.3);
            text-align: center;
            border-top: 4px solid ${i};
            max-width: 450px;
            width: 100%;
          }
          h1 { 
            color: ${i}; 
            margin-bottom: 15px; 
            font-size: 1.8rem;
          }
          p { 
            color: #d8b4fe; 
            font-size: 1.1rem; 
            line-height: 1.6; 
            margin-bottom: 30px;
          }
          .icon { 
            font-size: 4.5rem; 
            margin-bottom: 20px; 
            display: inline-block;
            animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }
          .btn {
            background-color: #6b21a8;
            color: white;
            border: none;
            padding: 12px 28px;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            text-decoration: none;
            display: inline-block;
            box-shadow: 0 4px 12px rgba(107, 33, 168, 0.4);
          }
          .btn:hover {
            background-color: #9333ea;
            transform: translateY(-1px);
            box-shadow: 0 6px 16px rgba(107, 33, 168, 0.5);
          }
          .btn:active {
            transform: translateY(0);
          }
          .secondary-msg {
            margin-top: 20px;
            font-size: 0.9rem;
            color: #94a3b8;
            display: none;
          }
          @keyframes popIn {
            0% { transform: scale(0); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">${n}</div>
          <h1>${e}</h1>
          <p id="main-message">${t}</p>
          <button id="close-btn" class="btn" onclick="handleClose()">${m.getInstance().t("oauth.closeWindow")}</button>
          <div id="fallback-msg" class="secondary-msg">
            ${m.getInstance().getLocale().startsWith("zh")?"\u5982\u679C\u7A97\u53E3\u6CA1\u6709\u81EA\u52A8\u5173\u95ED\uFF0C\u8BF7\u624B\u52A8\u5173\u95ED\u6B64\u6807\u7B7E\u9875\u3002":"If the window didn't close, you can safely close this tab manually."}
          </div>
        </div>
        <script>
          function handleClose() {
            window.close();
            // If window.close() failed to execute immediately (blocked by browser),
            // show the fallback message.
            document.getElementById('fallback-msg').style.display = 'block';
            document.getElementById('close-btn').innerText = '${m.getInstance().getLocale().startsWith("zh")?"\u8BF7\u624B\u52A8\u5173\u95ED":"Close Manually"}';
          }

          // Attempt to auto-close the window after 3 seconds on success
          if (${r}) {
            setTimeout(() => {
              try {
                window.close();
                // Check if it's still open (sometimes hard to detect but we can show the msg)
                setTimeout(() => {
                   document.getElementById('fallback-msg').style.display = 'block';
                }, 100);
              } catch(e) {}
            }, 3000);
          }
        </script>
      </body>
      </html>
    `}};var Ee=x(require("http")),je=x(require("https")),Se=require("url"),lt=require("child_process"),dt=x(require("vscode"));var Z=class{static cachedProxyUrl=void 0;static getProxyUrl(){if(this.cachedProxyUrl!==void 0)return this.cachedProxyUrl;try{let t=dt.workspace.getConfiguration("http").get("proxy");if(t&&t.trim())return p.getInstance().info(`[Proxy] Using VS Code configured proxy: ${t.trim()}`),this.cachedProxyUrl=t.trim(),this.cachedProxyUrl;let r=process.env.HTTPS_PROXY||process.env.https_proxy||process.env.HTTP_PROXY||process.env.http_proxy||process.env.ALL_PROXY||process.env.all_proxy;if(r&&r.trim())return p.getInstance().info(`[Proxy] Using environment proxy: ${r.trim()}`),this.cachedProxyUrl=r.trim(),this.cachedProxyUrl;if(process.platform==="win32")try{let i=(0,lt.execSync)(`powershell -NoProfile -Command "(Get-ItemProperty -Path 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings').ProxyServer"`,{encoding:"utf-8",timeout:2e3,stdio:["ignore","pipe","ignore"]}).trim();if(i){let n=i;if(i.includes("https=")){let o=i.match(/https=([^;]+)/i);o&&(n=o[1])}else if(i.includes("http=")){let o=i.match(/http=([^;]+)/i);o&&(n=o[1])}if(n){let o=n.startsWith("http")?n:`http://${n}`;return p.getInstance().info(`[Proxy] Using Windows registry proxy: ${o}`),this.cachedProxyUrl=o,this.cachedProxyUrl}}}catch{}return this.cachedProxyUrl=null,null}catch{return this.cachedProxyUrl=null,null}}static clearProxyCache(){this.cachedProxyUrl=void 0}static async request(e,t={}){let r=this.getProxyUrl(),i=t.timeoutMs||15e3;if(r)try{return await this.requestViaProxy(e,r,t,i)}catch(n){return p.getInstance().warn(`[Proxy] Request via proxy ${r} failed: ${n.message}. Retrying direct...`),await this.requestDirect(e,t,i)}else try{return await this.requestDirect(e,t,i)}catch(n){for(let o of[10808,7890,10809,1080,2080]){let a=`http://127.0.0.1:${o}`;try{p.getInstance().info(`[Proxy] Direct failed. Attempting fallback proxy ${a}...`);let c=await this.requestViaProxy(e,a,t,4e3);return this.cachedProxyUrl=a,p.getInstance().info(`[Proxy] Fallback proxy ${a} connected successfully.`),c}catch{}}throw n}}static requestDirect(e,t,r){return new Promise((i,n)=>{let l=(new Se.URL(e).protocol==="https:"?je:Ee).request(e,{method:t.method||"GET",headers:t.headers||{},timeout:r},d=>{let g=[];d.on("data",u=>g.push(u)),d.on("end",()=>{let f=Buffer.concat(g).toString("utf-8");i({status:d.statusCode||200,statusText:d.statusMessage||"",headers:d.headers,ok:(d.statusCode||200)>=200&&(d.statusCode||200)<300,text:async()=>f,json:async()=>JSON.parse(f)})})});l.on("timeout",()=>{l.destroy(),n(new Error(`Direct request timed out after ${r}ms`))}),l.on("error",n),t.body&&l.write(t.body),l.end()})}static requestViaProxy(e,t,r,i){return new Promise((n,o)=>{let a=new Se.URL(e),c=new Se.URL(t),l=!1,d=setTimeout(()=>{l||(l=!0,o(new Error(`Proxy request to ${e} timed out after ${i}ms`)))},i),g=Ee.request({host:c.hostname,port:c.port||80,method:"CONNECT",path:`${a.hostname}:${a.port||(a.protocol==="https:"?443:80)}`,headers:{Host:`${a.hostname}:${a.port||(a.protocol==="https:"?443:80)}`}});g.on("connect",(u,f)=>{if(u.statusCode!==200)return clearTimeout(d),l=!0,o(new Error(`Proxy CONNECT failed with status: ${u.statusCode} ${u.statusMessage}`));let w=a.protocol==="https:"?je.request({host:a.hostname,port:a.port||443,path:a.pathname+a.search,method:r.method||"GET",headers:{Host:a.hostname,...r.headers||{}},createConnection:()=>f,agent:!1}):Ee.request({host:a.hostname,port:a.port||80,path:a.pathname+a.search,method:r.method||"GET",headers:{Host:a.hostname,...r.headers||{}},createConnection:()=>f,agent:!1});w.on("response",A=>{let S=[];A.on("data",h=>S.push(h)),A.on("end",()=>{if(clearTimeout(d),!l){l=!0;let C=Buffer.concat(S).toString("utf-8");n({status:A.statusCode||200,statusText:A.statusMessage||"",headers:A.headers,ok:(A.statusCode||200)>=200&&(A.statusCode||200)<300,text:async()=>C,json:async()=>JSON.parse(C)})}})}),w.on("error",A=>{clearTimeout(d),l||(l=!0,o(A))}),r.body&&w.write(r.body),w.end()}),g.on("error",u=>{clearTimeout(d),l||(l=!0,o(u))}),g.end()})}};var ee=class extends Error{constructor(t,r){super(`Google token refresh failed (${r}: ${t}).`);this.oauthError=t;this.status=r}},Ie=class{async login(e){let t=new xe;try{let r=await t.start(),i=`http://localhost:${r}${T.REDIRECT_PATH}`,n=new URL(T.AUTH_URL);n.searchParams.append("client_id",T.CLIENT_ID),n.searchParams.append("redirect_uri",i),n.searchParams.append("response_type","code"),n.searchParams.append("scope",T.SCOPES.join(" ")),n.searchParams.append("access_type","offline"),n.searchParams.append("prompt","consent"),n.searchParams.append("include_granted_scopes","true"),e&&n.searchParams.append("login_hint",e),p.getInstance().info(`Opening browser for OAuth on port ${r}...`),await ke.env.openExternal(ke.Uri.parse(n.toString()));let o=await t.waitForAuthCode();p.getInstance().info("OAuth code received successfully.");let a=await this.exchangeCodeForTokens(o,i),c=await this.fetchUserProfile(a.accessToken);if(he.some(l=>c.email.toLowerCase().endsWith(l))&&!a.scopes.includes(T.AICODE_SCOPE))throw new Error(m.getInstance().t("authService.missingPermissions"));return p.getInstance().info(`Successfully authenticated user: ${c.email}`),{tokens:a,profile:c}}catch(r){throw p.getInstance().error("Login flow failed",r),r}}async exchangeCodeForTokens(e,t){let r=new URLSearchParams({client_id:T.CLIENT_ID,client_secret:T.CLIENT_SECRET,code:e,redirect_uri:t,grant_type:"authorization_code"});try{let i=await Z.request(T.TOKEN_URL,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:r.toString(),timeoutMs:12e3});if(!i.ok){let o=await i.text();throw new Error(`Token exchange failed: ${i.status} - ${o}`)}let n=await i.json();if(!n.refresh_token){let o=m.getInstance();throw new Error(o.t("authService.noRefreshToken"))}if(typeof n.access_token!="string"||!n.access_token||!Number.isFinite(n.expires_in)||n.expires_in<=0)throw new Error("Token exchange returned invalid credentials.");return{accessToken:n.access_token,refreshToken:n.refresh_token,expiresIn:n.expires_in,scopes:await this.readGrantedScopes(n.access_token,n.scope)}}catch(i){throw new Error(`Authentication token exchange failed: ${i.message}`)}}async refreshAccessToken(e){let t=new URLSearchParams({client_id:T.CLIENT_ID,client_secret:T.CLIENT_SECRET,refresh_token:e,grant_type:"refresh_token"});try{let r=await Z.request(T.TOKEN_URL,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:t.toString(),timeoutMs:12e3});if(!r.ok){let n="unknown_error";try{let o=await r.json();typeof o.error=="string"&&(n=o.error)}catch{}throw new ee(n,r.status)}let i=await r.json();if(typeof i.access_token!="string"||!i.access_token||!Number.isFinite(i.expires_in)||i.expires_in<=0)throw new Error("Token refresh returned invalid credentials.");return{accessToken:i.access_token,refreshToken:i.refresh_token||e,expiresIn:i.expires_in,scopes:await this.readGrantedScopes(i.access_token,i.scope)}}catch(r){throw p.getInstance().error("Error refreshing token",r),r instanceof ee?r:new Error(`Failed to refresh token: ${r.message}`)}}async readGrantedScopes(e,t){if(typeof t!="string"){let r=new URL(T.TOKEN_INFO_URL);r.searchParams.set("access_token",e);let i=await Z.request(r.toString(),{timeoutMs:12e3});if(!i.ok)throw new Error(`Could not verify Google permissions: ${i.status}`);if(t=(await i.json()).scope,typeof t!="string")throw new Error("Google did not return the granted permissions.")}return[...new Set(t.split(/\s+/).filter(Boolean))]}async fetchUserProfile(e){try{let t=await Z.request(T.USERINFO_URL,{headers:{Authorization:`Bearer ${e}`},timeoutMs:12e3});if(!t.ok)throw new Error(`Profile fetch failed: ${t.status}`);let r=await t.json();if(!r.email){let i=m.getInstance();throw new Error(i.t("authService.noEmail"))}return{email:r.email,name:r.name||r.email.split("@")[0],picture:r.picture}}catch(t){throw new Error(`Could not retrieve user profile: ${t.message}`)}}};H();var te=class{static getUserAgent(){let e=V.DEFAULT_VERSION,t=process.platform==="win32"?"windows":process.platform==="darwin"?"darwin":"linux",r=process.arch==="arm64"?"arm64":"amd64";return`antigravity/${e} ${t}/${r}`}static async request(e,t={}){let r={"User-Agent":this.getUserAgent(),"Content-Type":"application/json",...t.headers};t.accessToken&&(r.Authorization=`Bearer ${t.accessToken}`);try{let i=await Z.request(e,{method:t.method||"GET",headers:r,body:t.body?JSON.stringify(t.body):void 0,timeoutMs:15e3});if(!i.ok)throw new Error(`API Error: ${i.status} ${i.statusText}`);let n=await i.text();return n?JSON.parse(n):{}}catch(i){throw p.getInstance().error(`API Request failed for ${e}`,i.message),i}}};H();function tr(s){if(/^(claude|gpt)(?:[-_]|$)/i.test(s))return"3p";if(/^gemini(?:[-_]|$)/i.test(s))return"gemini"}function Te(s){if(/^3p(?:[-_]|$)/i.test(s?.bucketId??""))return"3p";if(/^gemini(?:[-_]|$)/i.test(s?.bucketId??""))return"gemini"}function ut(s,e){let t=(Array.isArray(s?.buckets)?s.buckets:[]).filter(r=>Te(r)===e);for(let r of Array.isArray(s?.groups)?s.groups:[])!r||!Array.isArray(r.buckets)||!(e==="3p"?/claude|gpt/i.test(r.displayName??""):/gemini/i.test(r.displayName??""))&&!r.buckets.some(n=>Te(n)===e)||t.push(...r.buckets.filter(n=>!Te(n)||Te(n)===e));return t}function gt(s){if(typeof s!="number"&&(typeof s!="string"||!s.trim()))return;let e=Number(s);return Number.isFinite(e)&&e>=0&&e<=1?e:void 0}function ht(s){return typeof s=="string"&&Number.isFinite(Date.parse(s))?s:void 0}function pt(s){let e;for(let t of s){if(!t||t.disabled)continue;let r=gt(t.remainingFraction);if(r===void 0)continue;let i=ht(t.resetTime);(!e||r<e.fraction||r===e.fraction&&(i?Date.parse(i):0)>(e.resetTime?Date.parse(e.resetTime):0))&&(e={fraction:r,resetTime:i})}return e?{value:Math.round(e.fraction*100),resetTime:e.resetTime}:void 0}function ft(s,e){let t={balances:{},hasError:!1},r={"3p":ut(e,"3p"),gemini:ut(e,"gemini")},i={"3p":pt(r["3p"]),gemini:pt(r.gemini)};for(let[n,o]of Object.entries(s)){if(!o||typeof o!="object")continue;let a=tr(n);if(a&&i[a])t.balances[n]={...i[a]};else if(a==="3p"||a&&r[a].length>0)t.hasError=!0;else if(o.quotaInfo){let c=gt(o.quotaInfo.remainingFraction??0);c!==void 0&&(t.balances[n]={value:Math.round(c*100),resetTime:ht(o.quotaInfo.resetTime)})}}return t}var Pe=class{async getBalanceInfo(e,t){let r={balances:{},plan:"unknown",projectId:t,hasError:!1};try{p.getInstance().debug("Attempting primary loadCodeAssist...");let i=await this.tryLoadCodeAssist(e);if(i&&(r.plan=this.parsePlanName(i.planName),r.projectId=i.projectId||r.projectId,i.balances&&Object.keys(i.balances).length>0&&(r.balances=i.balances)),Object.keys(r.balances).length===0){p.getInstance().debug("Attempting fallback daily loadCodeAssist...");let o=await this.tryFallbackLoadCodeAssist(e);o&&(r.plan==="unknown"&&(r.plan=this.parsePlanName(o.planName)),r.projectId||(r.projectId=o.projectId),o.balances&&Object.keys(o.balances).length>0&&(r.balances=o.balances))}p.getInstance().debug("Attempting to fetch available models...");let n=await this.tryFetchAvailableModels(e,r.projectId);r.hasError=n.hasError,Object.keys(n.balances).length>0&&(r.balances={...r.balances,...n.balances}),Object.keys(r.balances).length===0?(p.getInstance().warn("Could not extract credit balances from any API endpoints."),r.hasError=!0):p.getInstance().info(`Final balances retrieved: ${JSON.stringify(r.balances)}`)}catch(i){p.getInstance().error("Critical failure in getBalanceInfo",i),r.hasError=!0}return r}async tryLoadCodeAssist(e){try{let t=await te.request(V.LOAD_CODE_ASSIST,{method:"POST",body:{metadata:{ideType:"ANTIGRAVITY"}},accessToken:e}),r=this.parseCodeAssistData(t);if(r&&r.balances)for(let[i,n]of Object.entries(r.balances))p.getInstance().debug(`[tryLoadCodeAssist] Model: ${i}, Remaining Balance: ${n}`);return r}catch{return p.getInstance().debug("Primary loadCodeAssist failed or returned 404"),null}}async tryFallbackLoadCodeAssist(e){try{let t=await te.request(V.DAILY_LOAD_CODE_ASSIST,{method:"POST",body:{metadata:{ide_type:"ANTIGRAVITY",ide_version:V.DEFAULT_VERSION,ide_name:"antigravity"}},accessToken:e});return this.parseCodeAssistData(t)}catch{return p.getInstance().debug("Fallback loadCodeAssist failed"),null}}async tryFetchAvailableModels(e,t){let r=t?{project:t}:{};for(let i of V.FETCH_MODELS_URLS)try{p.getInstance().debug(`Attempting fetchAvailableModels at ${i}...`);let n=await te.request(i,{method:"POST",body:r,accessToken:e});if(n?.models&&Object.keys(n.models).length>0){let o,a=new URL(V.QUOTA_SUMMARY_PATH,i).toString();if(t)try{o=await te.request(a,{method:"POST",body:r,accessToken:e})}catch{p.getInstance().warn(`Could not fetch shared model quotas from ${a}.`)}let c=ft(n.models,o);if(Object.keys(c.balances).length>0||c.hasError)return p.getInstance().info(`Fetched model quotas from ${i}; shared quota sync ${c.hasError?"incomplete":"complete"}.`),c}}catch{p.getInstance().debug(`Failed to fetch models from ${i}`)}return{balances:{},hasError:!0}}parseCodeAssistData(e){if(!e)return null;let t={},r;if(e.paidTier){r=e.paidTier.name;let i=e.paidTier.availableCredits;Array.isArray(i)&&i.length>0&&i.forEach(n=>{let o=(n.creditType||n.modelName||n.modelId||n.id||n.name||"default").toString().toLowerCase(),a=n.creditAmount;a===void 0&&(a=n.amount||n.remaining||n.credits),a===void 0&&(a=0);let c=parseInt(a.toString(),10);isNaN(c)||(t[o]=c)})}return!r&&e.currentTier&&(r=e.currentTier.name),{balances:Object.keys(t).length>0?t:void 0,planName:r,projectId:e.cloudaicompanionProject}}parsePlanName(e){if(!e)return"unknown";let t=e.toLowerCase();return t.includes("ultra")?"ultra":t.includes("premium")?"premium":t.includes("free")||t.includes("standard")?"free":"unknown"}};H();var Ce=class{constructor(e){this.context=e}tokenOperations=new Map;async getAllAccounts(){return this.context.globalState.get(z.ACCOUNTS_LIST,[])}async getAccount(e){return(await this.getAllAccounts()).find(r=>r.email===e)||null}async saveAccount(e){let t=await this.getAllAccounts(),r=t.findIndex(n=>n.email===e.email),i={email:e.email,name:e.name,avatarUrl:e.avatarUrl,projectId:e.projectId,plan:"unknown",status:"active",balances:{},addedAt:new Date().toISOString(),isActive:!1,hasDeviceProfile:!1};return r>=0?t[r]={...t[r],...i,addedAt:t[r].addedAt}:t.push(i),await this.context.globalState.update(z.ACCOUNTS_LIST,t),await this.storeTokens(e.email,{accessToken:e.accessToken,refreshToken:e.refreshToken,expiresAt:e.expiresAt,scopes:e.scopes}),p.getInstance().info(`Account saved/updated: ${e.email}`),i}async removeAccount(e){let r=(await this.getAllAccounts()).filter(i=>i.email!==e);await this.context.globalState.update(z.ACCOUNTS_LIST,r),await this.serializeTokens(e,async()=>{await this.context.secrets.delete(q.REFRESH_TOKEN(e)),await this.context.secrets.delete(q.ACCESS_TOKEN(e)),await this.context.secrets.delete(q.METADATA(e))}),p.getInstance().info(`Account removed: ${e}`)}async updateAccount(e,t){let r=await this.getAllAccounts(),i=r.findIndex(n=>n.email===e);i>=0&&(r[i]={...r[i],...t},await this.context.globalState.update(z.ACCOUNTS_LIST,r))}async getActiveAccountEmail(){return this.context.globalState.get(z.ACTIVE_ACCOUNT,null)}async setActiveAccount(e){let r=(await this.getAllAccounts()).map(i=>({...i,isActive:i.email===e}));await this.context.globalState.update(z.ACCOUNTS_LIST,r),await this.context.globalState.update(z.ACTIVE_ACCOUNT,e),p.getInstance().info(`Active account set to: ${e}`)}async storeTokens(e,t){await this.serializeTokens(e,()=>this.writeTokens(e,t))}async storeTokensIfUnchanged(e,t,r){return this.serializeTokens(e,async()=>{let i=await this.readTokens(e);return!i||i.refreshToken!==r.refreshToken||i.accessToken!==r.accessToken||i.expiresAt!==r.expiresAt||JSON.stringify(i.scopes)!==JSON.stringify(r.scopes)?!1:(await this.writeTokens(e,t),!0)})}async serializeTokens(e,t){let i=(this.tokenOperations.get(e)??Promise.resolve()).catch(()=>{}).then(t);this.tokenOperations.set(e,i);try{return await i}finally{this.tokenOperations.get(e)===i&&this.tokenOperations.delete(e)}}async writeTokens(e,t){await this.context.secrets.store(q.REFRESH_TOKEN(e),t.refreshToken),await this.context.secrets.store(q.ACCESS_TOKEN(e),t.accessToken),await this.context.secrets.store(q.METADATA(e),JSON.stringify({expiresAt:t.expiresAt,scopes:t.scopes}))}async getTokens(e){return this.serializeTokens(e,()=>this.readTokens(e))}async readTokens(e){try{let t=await this.context.secrets.get(q.REFRESH_TOKEN(e)),r=await this.context.secrets.get(q.ACCESS_TOKEN(e)),i=await this.context.secrets.get(q.METADATA(e));if(!t||!r)return null;let n=i?JSON.parse(i):{expiresAt:0};return{refreshToken:t,accessToken:r,expiresAt:n.expiresAt,scopes:Array.isArray(n.scopes)?n.scopes.filter(o=>typeof o=="string"):void 0}}catch(t){return p.getInstance().error(`Failed to retrieve tokens for ${e}`,t),null}}async getAccountSummaries(){return(await this.getAllAccounts()).map(t=>({email:t.email,displayName:t.alias||t.name||t.email,avatarUrl:t.avatarUrl,balances:t.balances,status:t.status,eligibility:t.eligibility,isActive:t.isActive}))}deviceProfileKey(e){return`antigravity.account.${e}.deviceProfile`}async storeDeviceProfile(e,t){await this.context.secrets.store(this.deviceProfileKey(e),JSON.stringify(t)),await this.updateAccount(e,{hasDeviceProfile:!0}),p.getInstance().info(`Device profile stored securely for: ${e}`)}async getDeviceProfile(e){try{let t=await this.context.secrets.get(this.deviceProfileKey(e));return t?JSON.parse(t):null}catch(t){return p.getInstance().error(`Failed to retrieve device profile for ${e}`,t),null}}async getPreferredModel(){return this.context.globalState.get(z.PREFERRED_MODEL,null)}async setPreferredModel(e){await this.context.globalState.update(z.PREFERRED_MODEL,e),p.getInstance().info(`Preferred model set to: ${e||"(none)"}`)}async getBalancesLastRefreshed(){return this.context.globalState.get(z.BALANCES_LAST_REFRESHED,0)}async setBalancesLastRefreshed(e){await this.context.globalState.update(z.BALANCES_LAST_REFRESHED,e)}};var M=x(require("vscode")),P=x(require("fs")),D=x(require("path")),Tt=x(require("os")),Pt=x(require("crypto")),Ct=require("child_process"),Rt=x(require("sql.js"));var Re=x(require("os")),R=x(require("path")),mt=x(require("fs")),re=class{static getAntigravityDataPath(e){if(e){let o=R.resolve(e);for(;R.dirname(o)!==o;){if(R.basename(o).toLowerCase()==="user")return R.dirname(o);o=R.dirname(o)}throw new Error("Cannot resolve Antigravity user data from extension storage.")}let t=Re.platform(),r=Re.homedir(),i=["Antigravity IDE","Antigravity"],n="";switch(t){case"win32":n=process.env.APPDATA||R.join(r,"AppData","Roaming");break;case"darwin":n=R.join(r,"Library","Application Support");break;case"linux":n=process.env.XDG_CONFIG_HOME||R.join(r,".config");break;default:throw new Error(`Unsupported operating system: ${t}`)}for(let o of i){let a=R.join(n,o);if(mt.existsSync(a))return a}return R.join(n,"Antigravity IDE")}static getVscdbPath(e){return R.join(this.getAntigravityDataPath(e),"User","globalStorage","state.vscdb")}static getProfileVscdbPath(e){return e?R.join(R.dirname(e),"state.vscdb"):this.getVscdbPath()}static resolveExtensionPath(e,t){return R.isAbsolute(t)?t:R.join(e,t)}static getStorageJsonPath(e){return R.join(this.getAntigravityDataPath(e),"storage.json")}};var ne=class{static decodeFields(e){let t=0,r=()=>{let n=0n;for(let o=0n;o<70n;o+=7n){if(t>=e.length)throw new Error("Truncated protobuf varint.");let a=e[t++];if(n|=BigInt(a&127)<<o,a<128)return n}throw new Error("Invalid protobuf varint.")},i=[];for(;t<e.length;){let n=Number(r()),o=n>>>3,a=n&7;if(!o)throw new Error("Invalid protobuf field.");if(a===0){i.push({number:o,wireType:a,value:r()});continue}let c=a===2?Number(r()):a===1?8:a===5?4:-1;if(c<0||!Number.isSafeInteger(c)||c>e.length-t)throw new Error("Invalid protobuf field length.");i.push({number:o,wireType:a,value:e.subarray(t,t+c)}),t+=c}return i}static getBytesField(e,t){return this.decodeFields(e).find(r=>r.number===t&&r.wireType===2)?.value}static getUnifiedValue(e,t){for(let r of this.decodeFields(Buffer.from(e,"base64"))){if(r.number!==1||r.wireType!==2)continue;let i=r.value,n=this.getBytesField(i,1);if(!n||Buffer.from(n).toString("utf8")!==t)continue;let o=this.getBytesField(i,2),a=o&&this.getBytesField(o,1);return a?Buffer.from(a).toString("utf8"):void 0}}static extractUserStatusEmail(e){try{let t=this.getUnifiedValue(e,"userStatusSentinelKey");if(!t)return null;let r=Buffer.from(t,"base64");for(let i of[7,3]){let n=this.getBytesField(r,i),o=n?Buffer.from(n).toString("utf8").trim():"";if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o))return o}return null}catch{return null}}static concatBytes(...e){let t=e.reduce((n,o)=>n+o.length,0),r=new Uint8Array(t),i=0;for(let n of e)r.set(n,i),i+=n.length;return r}static encodeVarint(e){let t=[],r=BigInt(e);for(;r>=128n;)t.push(Number(r&127n|128n)),r>>=7n;return t.push(Number(r)),new Uint8Array(t)}static encodeVarintField(e,t){let r=e<<3|0,i=this.encodeVarint(r),n=this.encodeVarint(t);return this.concatBytes(i,n)}static encodeLenDelimField(e,t){let r=e<<3|2,i=this.encodeVarint(r),n=this.encodeVarint(t.length),o=new Uint8Array(i.length+n.length+t.length);return o.set(i,0),o.set(n,i.length),o.set(t,i.length+n.length),o}static encodeStringField(e,t){let i=new TextEncoder().encode(t);return this.encodeLenDelimField(e,i)}static createOAuthInfo(e,t,r,i=!1,n,o){if(i&&o){let{PERSONAL_EMAIL_DOMAINS:S}=(H(),Ze(at)),h=o.toLowerCase();S.some($=>h.endsWith($))&&(i=!1)}let a=this.encodeStringField(1,e),c=this.encodeStringField(2,"Bearer"),l=this.encodeStringField(3,t),g=this.encodeVarint(8),u=this.encodeVarint(r),f=new Uint8Array(g.length+u.length);f.set(g,0),f.set(u,g.length);let y=this.encodeLenDelimField(4,f),w=n?this.encodeStringField(5,n):new Uint8Array,A=i?this.encodeVarintField(6,1):new Uint8Array;return this.concatBytes(a,c,l,y,w,A)}static createUnifiedStateEntry(e,t){let r=Buffer.from(t).toString("base64"),i=this.encodeStringField(1,r),n=this.concatBytes(this.encodeStringField(1,e),this.encodeLenDelimField(2,i)),o=this.encodeLenDelimField(1,n);return Buffer.from(o).toString("base64")}static buildDataEntryBytes(e,t){let r=this.encodeStringField(1,t);return this.concatBytes(this.encodeStringField(1,e),this.encodeLenDelimField(2,r))}static createMultiEntryTopic(e){let t=e.map(i=>this.encodeLenDelimField(1,this.buildDataEntryBytes(i.sentinelKey,i.value))),r=this.concatBytes(...t);return Buffer.from(r).toString("base64")}static createUnifiedOAuthToken(e,t,r,i=!1,n,o,a){let c=this.createOAuthInfo(e,t,r,i,n,o),l=Buffer.from(c).toString("base64"),d=JSON.stringify({state:"signedIn",context:{project:a||"",showProjectError:!1,errorMessage:"",ineligibleMessage:"",verificationUrl:"",isGcpTos:i,browserOpenFailed:!1,appealUrl:"",appealLinkText:""}});return this.createMultiEntryTopic([{sentinelKey:"oauthTokenInfoSentinelKey",value:l},{sentinelKey:"authStateWithContextSentinelKey",value:d}])}static createUserStatusPayload(e,t,r){let i=[this.encodeVarintField(2,1),this.encodeStringField(3,t||e),this.encodeStringField(7,e),this.encodeVarintField(31,1),this.encodeVarintField(34,1)];return r&&i.push(this.encodeStringField(38,r)),this.concatBytes(...i)}static createMinimalUserStatusPayload(e){return this.createUserStatusPayload(e)}static createStringValuePayload(e){return this.encodeStringField(3,e)}};H();var vt=x(require("os")),Y=x(require("path")),Ve=x(require("fs")),Me=require("child_process");var qe="1.16.5";function wt(){try{let s=vt.platform();return s==="win32"?nr():s==="darwin"?ir():or()}catch(s){return p.getInstance().warn("Failed to detect Antigravity version",s),null}}function yt(s){return rr(s.short,qe)>=0}function rr(s,e){let t=s.split(".").map(Number),r=e.split(".").map(Number),i=Math.max(t.length,r.length);for(let n=0;n<i;n++){let o=t[n]||0,a=r[n]||0;if(o>a)return 1;if(o<a)return-1}return 0}function nr(){let s=[Y.join(process.env.LOCALAPPDATA||"","Programs","Antigravity IDE","Antigravity IDE.exe"),Y.join(process.env.PROGRAMFILES||"","Antigravity IDE","Antigravity IDE.exe"),Y.join(process.env.LOCALAPPDATA||"","Programs","Antigravity IDE","Antigravity.exe"),Y.join(process.env.PROGRAMFILES||"","Antigravity IDE","Antigravity.exe"),Y.join(process.env.LOCALAPPDATA||"","Programs","Antigravity","Antigravity.exe"),Y.join(process.env.PROGRAMFILES||"","Antigravity","Antigravity.exe")];for(let e of["C:","D:","E:","F:"])s.push(Y.join(e,"Program Files","Antigravity IDE","Antigravity IDE.exe")),s.push(Y.join(e,"Program Files","Antigravity IDE","Antigravity.exe")),s.push(Y.join(e,"Program Files","Antigravity","Antigravity.exe"));for(let e of s)if(Ve.existsSync(e))try{let t=(0,Me.execSync)(`powershell -NoProfile -Command "(Get-Item '${e}').VersionInfo.FileVersion"`,{encoding:"utf-8",timeout:5e3}).trim();if(t&&/^\d+\.\d+/.test(t))return{full:t,short:bt(t)}}catch{p.getInstance().debug(`Failed to read version from ${e}`)}return null}function ir(){let s=["/Applications/Antigravity IDE.app/Contents/Info.plist","/Applications/Antigravity.app/Contents/Info.plist"];for(let e of s)if(Ve.existsSync(e))try{let t=(0,Me.execSync)(`/usr/libexec/PlistBuddy -c "Print :CFBundleShortVersionString" "${e}"`,{encoding:"utf-8",timeout:5e3}).trim();if(t&&/^\d+\.\d+/.test(t))return{full:t,short:bt(t)}}catch{p.getInstance().debug(`Failed to read version from ${e}`)}return null}function or(){let s=["antigravity-ide","Antigravity IDE","antigravity","Antigravity"];for(let e of s)try{let t=e.includes(" ")?`"${e}"`:e,r=(0,Me.execSync)(`${t} --version 2>/dev/null`,{encoding:"utf-8",timeout:5e3}).trim(),i=r.match(/(\d+\.\d+\.\d+)/);if(i)return{full:r,short:i[1]}}catch{}return null}function bt(s){let e=s.match(/(\d+\.\d+\.\d+)/);return e?e[1]:s}var He=require("child_process"),_e=x(require("path")),ar='$ErrorActionPreference="Stop"; $ProgressPreference="SilentlyContinue"; @(Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $_.CreationDate } | ForEach-Object { [pscustomobject]@{pid=$_.ProcessId;parentPid=$_.ParentProcessId;executable=$_.ExecutablePath;started=$_.CreationDate.ToUniversalTime().ToString("o")} }) | ConvertTo-Json -Compress';function sr(){if(process.platform==="win32"){let e=(0,He.execFileSync)("powershell.exe",["-NoProfile","-NonInteractive","-EncodedCommand",Buffer.from(ar,"utf16le").toString("base64")],{encoding:"utf8",windowsHide:!0,stdio:["ignore","pipe","pipe"],timeout:1e4,maxBuffer:4194304}),t=JSON.parse(e);return(Array.isArray(t)?t:[t]).filter(r=>typeof r.executable=="string")}return(0,He.execFileSync)("/bin/ps",["-eo","pid=,ppid=,lstart=,comm="],{encoding:"utf8",timeout:5e3}).split(`
`).flatMap(e=>{let t=e.trim().match(/^(\d+)\s+(\d+)\s+(\S+\s+\S+\s+\d+\s+\S+\s+\d+)\s+(.+)$/);return t?[{pid:Number(t[1]),parentPid:Number(t[2]),started:t[3],executable:t[4]}]:[]})}function cr(s,e){return process.platform==="win32"?_e.resolve(s).toLowerCase()===_e.resolve(e).toLowerCase():s===e}function At(s,e=sr()){let t=new Set(e.filter(i=>cr(i.executable,s)).map(i=>i.pid)),r=!0;for(;r;){r=!1;for(let i of e)t.has(i.parentPid)&&!t.has(i.pid)&&(t.add(i.pid),r=!0)}return e.filter(i=>t.has(i.pid))}var ie=x(require("fs")),Ke=x(require("path")),St=x(require("os")),Et=x(require("http"));function ve(s){if(!Number.isSafeInteger(s)||s<=0)return!1;try{return process.kill(s,0),!0}catch(e){return e.code==="EPERM"}}function lr(){return["antigravity","antigravity-ide"].map(s=>Ke.join(St.homedir(),".gemini",s,"daemon"))}function xt(s,e,t){return new Promise((r,i)=>{let n=Et.request({hostname:"127.0.0.1",port:s,path:`/exa.language_server_pb.LanguageServerService/${t}`,method:"POST",headers:{"Content-Type":"application/json","Content-Length":2,"x-codeium-csrf-token":e}},o=>{let a="";o.setEncoding("utf8"),o.on("data",c=>{a+=c,a.length>4194304&&n.destroy(new Error("Runtime response too large."))}),o.on("error",i),o.on("end",()=>{if(o.statusCode!==200){i(new Error("Antigravity runtime is unavailable."));return}try{r(JSON.parse(a))}catch{i(new Error("Invalid Antigravity runtime response."))}})});n.setTimeout(5e3,()=>n.destroy(new Error("Antigravity runtime request timed out."))),n.on("error",i),n.end("{}")})}async function dr(s,e){let t=await xt(s,e,"GetAuthStatus");if(!t.authResult)throw new Error("Antigravity runtime did not return authentication status.");if(t.authResult.hasValidAuth!==!0&&!t.authResult.ineligible)return{email:null};let r=await xt(s,e,"GetUserStatus");if(!r.userStatus)throw new Error("Antigravity runtime did not return user status.");let i=r.userStatus.email,n=typeof i=="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.trim())?i.trim():null;return t.authResult.hasValidAuth!==!0?{email:n,status:t.authResult.ineligible?.verificationUrl?"verificationRequired":"ineligible",error:t.authResult.uiMessage}:{email:n}}async function We(s=lr()){let e=[];for(let n of s)if(ie.existsSync(n))for(let o of ie.readdirSync(n)){if(!/^hub_\d+\.json$/.test(o))continue;let a=Ke.join(n,o);try{e.push({file:a,modified:ie.statSync(a).mtimeMs})}catch{}}e.sort((n,o)=>o.modified-n.modified);let t=new Set,r=[];for(let{file:n}of e)try{let o=JSON.parse(ie.readFileSync(n,"utf8"));if(t.has(o.pid)||!ve(o.pid)||(t.add(o.pid),!Number.isInteger(o.httpPort)||o.httpPort<1||o.httpPort>65535||typeof o.csrfToken!="string"))continue;let a=await dr(o.httpPort,o.csrfToken);r.push({...a,pid:o.pid})}catch{}if(new Set(r.map(n=>n.email?.toLowerCase()??null)).size>1)throw new Error("Antigravity backends report conflicting accounts.");return r[0]}var It=require("child_process");H();var ur=String.raw`
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
Add-Type -TypeDefinition @'
using System;
using System.ComponentModel;
using System.Runtime.InteropServices;
public static class AgMultiCredential {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct Credential {
    public uint Flags, Type;
    public string TargetName, Comment;
    public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
    public uint CredentialBlobSize;
    public IntPtr CredentialBlob;
    public uint Persist, AttributeCount;
    public IntPtr Attributes;
    public string TargetAlias, UserName;
  }
  [DllImport("advapi32.dll", EntryPoint="CredReadW", CharSet=CharSet.Unicode, SetLastError=true)]
  static extern bool ReadCredential(string target, uint type, uint flags, out IntPtr value);
  [DllImport("advapi32.dll", EntryPoint="CredWriteW", CharSet=CharSet.Unicode, SetLastError=true)]
  static extern bool WriteCredential(ref Credential value, uint flags);
  [DllImport("advapi32.dll", EntryPoint="CredDeleteW", CharSet=CharSet.Unicode, SetLastError=true)]
  static extern bool DeleteCredential(string target, uint type, uint flags);
  [DllImport("advapi32.dll")] static extern void CredFree(IntPtr value);
  public static string Read(string target) {
    IntPtr ptr;
    if (!ReadCredential(target, 1, 0, out ptr)) {
      int code=Marshal.GetLastWin32Error();
      if (code==1168) return null;
      throw new Win32Exception(code);
    }
    try {
      Credential c=(Credential)Marshal.PtrToStructure(ptr, typeof(Credential));
      byte[] bytes=new byte[c.CredentialBlobSize];
      Marshal.Copy(c.CredentialBlob, bytes, 0, bytes.Length);
      return Convert.ToBase64String(bytes);
    } finally { CredFree(ptr); }
  }
  public static void Write(string target, string account, string value) {
    byte[] bytes=Convert.FromBase64String(value);
    IntPtr ptr=Marshal.AllocHGlobal(bytes.Length);
    try {
      Marshal.Copy(bytes,0,ptr,bytes.Length);
      Credential c=new Credential();
      c.Type=1; c.TargetName=target; c.UserName=account;
      c.CredentialBlobSize=(uint)bytes.Length; c.CredentialBlob=ptr; c.Persist=2;
      if (!WriteCredential(ref c,0)) throw new Win32Exception(Marshal.GetLastWin32Error());
    } finally { Marshal.FreeHGlobal(ptr); }
  }
  public static void Remove(string target) {
    if (!DeleteCredential(target,1,0) && Marshal.GetLastWin32Error()!=1168)
      throw new Win32Exception(Marshal.GetLastWin32Error());
  }
}
'@
$request = [Console]::In.ReadToEnd() | ConvertFrom-Json
switch ($request.action) {
  'read' { $value=[AgMultiCredential]::Read($request.target); @{value=$value} | ConvertTo-Json -Compress }
  'write' { [AgMultiCredential]::Write($request.target,$request.account,$request.value); '{"ok":true}' }
  'remove' { [AgMultiCredential]::Remove($request.target); '{"ok":true}' }
  default { throw 'Unknown credential operation' }
}
`;function pe(s,e,t){return new Promise((r,i)=>{let n=(0,It.execFile)(s,e,{windowsHide:!0,timeout:15e3,maxBuffer:1048576},(o,a)=>{if(o){let c=new Error(`Credential store operation failed (${o.code??"unknown"}).`);Object.assign(c,{code:o.code}),i(c)}else r(a.trim())});n.stdin?.on("error",()=>{}),n.stdin?.end(t)})}var Le=class{constructor(e=de.SERVICE,t=de.ACCOUNT,r=process.platform){this.service=e;this.account=t;this.platform=r}async windows(e,t){let r=await pe("powershell.exe",["-NoProfile","-NonInteractive","-EncodedCommand",Buffer.from(ur,"utf16le").toString("base64")],JSON.stringify({action:e,target:`${this.service}:${this.account}`,account:this.account,value:t===void 0?void 0:Buffer.from(t,"utf8").toString("base64")})),i=JSON.parse(r);return i.value?Buffer.from(i.value,"base64").toString("utf8"):void 0}async read(){if(this.platform==="win32")return this.windows("read");try{return this.platform==="darwin"?await pe("/usr/bin/security",["find-generic-password","-s",this.service,"-a",this.account,"-w"]):await pe("secret-tool",["lookup","service",this.service,"username",this.account])||void 0}catch(e){let t=e.code;if(this.platform==="darwin"&&t===44||this.platform==="linux"&&t===1)return;throw e}}async write(e){if(this.platform==="win32")await this.windows("write",e);else if(this.platform==="darwin"){let t=r=>'"'+r.replace(/\\/g,"\\\\").replace(/"/g,'\\"')+'"';await pe("/usr/bin/security",["-i"],`add-generic-password -U -s ${t(this.service)} -a ${t(this.account)} -w ${t(e)}
`)}else await pe("secret-tool",["store","--label=Antigravity","service",this.service,"username",this.account],e)}async remove(){this.platform==="win32"?await this.windows("remove"):this.platform==="darwin"?await pe("/usr/bin/security",["delete-generic-password","-s",this.service,"-a",this.account]):await pe("secret-tool",["clear","service",this.service,"username",this.account])}};var F=x(require("fs")),oe=x(require("crypto"));function kt(s){let e=oe.randomBytes(32),t=oe.randomBytes(12),r=oe.createCipheriv("aes-256-gcm",e,t),i=Buffer.concat([r.update(JSON.stringify(s),"utf8"),r.final()]);return{key:e,encrypted:Buffer.concat([t,r.getAuthTag(),i])}}async function pr(s,e){let t=`${s}.ag-multi-${oe.randomUUID()}.tmp`;try{let r=F.openSync(t,"wx",384);try{F.writeFileSync(r,e),F.fsyncSync(r)}finally{F.closeSync(r)}for(let i=0;;i++)try{F.renameSync(t,s);break}catch(n){if(i>=7||!["EBUSY","EPERM","EACCES"].includes(n.code??""))throw n;await new Promise(o=>setTimeout(o,250))}}finally{F.existsSync(t)&&F.unlinkSync(t)}}async function ae(s,e,t={}){let r={operationId:s.operationId,email:s.email,phase:e,updatedAt:new Date().toISOString(),...t};await pr(s.resultPath,JSON.stringify(r))}var De=class{constructor(e){this.context=e}switching=!1;get globalStoragePath(){return this.context?.globalStorageUri.fsPath}usesNativeAuth(){return P.existsSync(D.join(M.env.appRoot,"extensions","agy"))}requiresAICodeScope(e){return this.usesNativeAuth()&&he.some(t=>e.toLowerCase().endsWith(t))}getSwitchPaths(){let e=D.join(D.dirname(re.getVscdbPath(this.globalStoragePath)),de.SWITCH_DIRECTORY);return{directory:e,resultPath:D.join(e,"result.json"),lockPath:D.join(e,"switch.lock")}}async injectAccountState(e,t,r,i=!0){let n=m.getInstance();if(this.switching)return M.window.showWarningMessage(n.t("stateDb.switchInProgress")),"cancelled";this.switching=!0;let o=!1,a,c,l=this.getSwitchPaths();try{let d=wt();if(d&&!yt(d))return M.window.showErrorMessage(n.t("stateDb.outdatedAntigravity",{minVersion:qe}),{modal:!0}),"error";let g=[...new Set([re.getVscdbPath(this.globalStoragePath),re.getProfileVscdbPath(this.globalStoragePath)])];if(g.some(k=>!P.existsSync(k)))return M.window.showErrorMessage(n.t("stateDb.dbNotFound")),"error";if(!t.accessToken||!t.refreshToken||!Number.isFinite(t.expiresAt))throw new Error("Missing or invalid account tokens.");if(this.requiresAICodeScope(e.email)&&!t.scopes?.includes(T.AICODE_SCOPE))throw new Error(n.t("authService.missingPermissions"));let u=this.findAntigravityExe();if(!u)throw new Error("Cannot find the running Antigravity executable.");let f=this.context?D.join(this.context.extensionPath,"dist","inject-worker.js"):D.join(__dirname,"inject-worker.js");if(!P.existsSync(f))throw new Error("Account switch worker is missing; reinstall the extension.");if(P.mkdirSync(l.directory,{recursive:!0,mode:448}),P.existsSync(l.lockPath)){let k=JSON.parse(P.readFileSync(l.lockPath,"utf8"));if(ve(k.pid))return M.window.showWarningMessage(n.t("stateDb.switchInProgress")),"cancelled";P.unlinkSync(l.lockPath)}if(c=Pt.randomUUID(),P.writeFileSync(l.lockPath,JSON.stringify({operationId:c,pid:process.pid}),{flag:"wx",mode:384}),o=!0,i){let k=n.t("switchPrompt.actionYes");if(await M.window.showInformationMessage(n.t("switchPrompt.title",{email:e.email}),{modal:!0,detail:n.t("stateDb.reloadPrompt")},k)!==k)return"cancelled"}if(!await M.workspace.saveAll(!0))return"cancelled";let y=!he.some(k=>e.email.toLowerCase().endsWith(k)),w=[{key:L.OAUTH_TOKEN,value:ne.createUnifiedOAuthToken(t.accessToken,t.refreshToken,t.expiresAt,y,void 0,e.email,e.projectId)},{key:L.USER_STATUS,value:ne.createUnifiedStateEntry("userStatusSentinelKey",ne.createUserStatusPayload(e.email,e.name,e.avatarUrl))},{key:L.ONBOARDING,value:"true"},{key:L.LEGACY,value:null},{key:L.AUTH_STATUS,value:null},{key:L.PROFILE_URL,value:e.avatarUrl??null},{key:L.ENTERPRISE_PREFS,value:e.projectId?ne.createUnifiedStateEntry("enterpriseGcpProjectId",ne.createStringValuePayload(e.projectId)):null}],A={[L.ONBOARDING_JETSKI_USERNAME]:e.email,[L.ONBOARDING_JETSKI_GCP_TOS]:String(y),[L.ONBOARDING_JETSKI_STRATEGY]:y?"gcp":"google",[L.ONBOARDING_AGY_USERNAME]:e.email,[L.ONBOARDING_AGY_GCP_TOS]:String(y)};w.push(...Object.entries(A).map(([k,O])=>({key:k,value:O})));let S;if(r){let k=new Date().toUTCString();w.push({key:L.TELEMETRY_SERVICE_MACHINE_ID,value:r.macMachineId},{key:L.STORAGE_SERVICE_MACHINE_ID,value:r.devDeviceId},{key:L.TELEMETRY_FIRST_SESSION_DATE,value:r.firstSessionDate},{key:L.TELEMETRY_CURRENT_SESSION_DATE,value:k},{key:L.TELEMETRY_LAST_SESSION_DATE,value:k}),S={[ue.MACHINE_ID]:r.machineId,[ue.MAC_MACHINE_ID]:r.macMachineId,[ue.DEV_DEVICE_ID]:r.devDeviceId,[ue.SQM_ID]:r.sqmId,[ue.SERVICE_MACHINE_ID]:r.devDeviceId}}let C=["--user-data-dir",re.getAntigravityDataPath(this.globalStoragePath)];M.workspace.workspaceFile?.scheme==="file"?C.push(M.workspace.workspaceFile.fsPath):M.workspace.workspaceFolders&&C.push(...M.workspace.workspaceFolders.filter(k=>k.uri.scheme==="file").map(k=>k.uri.fsPath));let $={version:1,operationId:c,email:e.email,tokens:t,isGcpTos:y,dbPaths:g,rows:w,modernStoragePatch:A,nativeAuth:this.usesNativeAuth(),nativeTokenFile:D.join(Tt.homedir(),".gemini",de.FALLBACK_FILE),storageJsonPath:re.getStorageJsonPath(this.globalStoragePath),storageJsonPatch:S,executable:u,relaunchArgs:C,resultPath:l.resultPath,lockPath:l.lockPath,processIds:At(u)},U=kt($);a=D.join(l.directory,`${c}.enc`),P.writeFileSync(a,U.encrypted,{flag:"wx",mode:384}),await ae($,"preparing");let N=(0,Ct.spawn)(process.execPath,[f,a],{detached:!0,stdio:["ignore","ignore","ignore","ipc"],windowsHide:!0,cwd:D.dirname(f),env:{...process.env,ELECTRON_RUN_AS_NODE:"1"}});return await new Promise((k,O)=>{let J=setTimeout(()=>{N.kill(),O(new Error("Account switch worker did not become ready."))},2e4);N.once("error",()=>{clearTimeout(J),O(new Error("Account switch worker could not start."))}),N.once("exit",()=>{clearTimeout(J),O(new Error("Account switch worker exited during preparation."))}),N.once("message",Q=>{clearTimeout(J),Q.type==="ready"?k():O(new Error(Q.error??"Account switch worker initialization failed."))}),N.send({type:"prepare",key:U.key.toString("base64")})}),U.key.fill(0),P.writeFileSync(l.lockPath,JSON.stringify({operationId:c,pid:N.pid}),{mode:384}),await new Promise((k,O)=>N.send({type:"begin"},J=>J?O(new Error("Could not start account switch.")):k())),N.disconnect(),N.unref(),o=!1,a=void 0,p.getInstance().info(`Account switch scheduled (${c}); success awaits runtime verification.`),M.window.showInformationMessage(n.t("stateDb.switchScheduled",{email:e.email})),await M.commands.executeCommand("workbench.action.quit"),"scheduled"}catch(d){let g=d instanceof Error?d.message:"Account switch failed.";return p.getInstance().error("Could not schedule account switch",d),M.window.showErrorMessage(n.t("stateDb.injectionFailed",{error:g})),c&&o&&await ae({operationId:c,email:e.email,resultPath:l.resultPath},"failed",{error:g}),"error"}finally{this.switching=!1,o&&P.existsSync(l.lockPath)&&P.unlinkSync(l.lockPath),a&&P.existsSync(a)&&P.unlinkSync(a)}}async readCurrentAntigravityEmail(){if(this.usesNativeAuth()){let e=await We();return e?.status?null:e?.email??null}return this.readCurrentEmailFromDb()}async readCurrentEmailFromDb(){let e=re.getVscdbPath(this.globalStoragePath);if(!P.existsSync(e))return null;let t=await(0,Rt.default)(),r=new t.Database(P.readFileSync(e));try{let i=r.prepare("SELECT value FROM ItemTable WHERE key = ?");try{return i.bind([L.USER_STATUS]),i.step()?ne.extractUserStatusEmail(String(i.get()[0])):null}finally{i.free()}}finally{r.close()}}async verifyPendingSwitch(e={}){let{resultPath:t}=this.getSwitchPaths();if(!P.existsSync(t))return!1;let r=JSON.parse(P.readFileSync(t,"utf8")),i="antigravity.switch.lastReportedOperation";if(this.context?.globalState.get(i)===r.operationId)return!1;let n=Date.now(),o,a=null;for(;r.phase!=="verified"&&r.phase!=="failed"&&Date.now()-n<(e.timeoutMs??6e4);){let l=JSON.parse(P.readFileSync(t,"utf8"));if(l.operationId!==r.operationId)return!1;if(r=l,r.phase==="awaitingVerification")try{let d=this.usesNativeAuth()?await We():void 0;if(a=this.usesNativeAuth()?d?.email??null:await this.readCurrentEmailFromDb(),d?.status){r.phase="failed",r.error=m.getInstance().t(d.status==="verificationRequired"?"service.accountVerificationRequired":"service.accountNotEligible",{email:r.email,reason:d.error??""}),await ae({...r,resultPath:t},"failed",{actualEmail:a??void 0,error:r.error,reasonCode:d.status==="verificationRequired"?"VALIDATION_REQUIRED":"INELIGIBLE_ACCOUNT"});break}let g=await this.readCurrentEmailFromDb(),u=this.usesNativeAuth()?await new Le().read():void 0,f=u?JSON.parse(u):void 0,y=f?.id_token_email??(this.usesNativeAuth()?void 0:g),w=!this.usesNativeAuth()||!!(f?.token?.access_token&&f.token.refresh_token),A=r.email.toLowerCase();if(a?.toLowerCase()===A&&g?.toLowerCase()===A&&y?.toLowerCase()===A&&w){if(o??=Date.now(),Date.now()-o<(e.stabilityMs??2e4)){await new Promise(S=>setTimeout(S,e.pollIntervalMs??1e3));continue}await ae({...r,resultPath:t},"verified",{actualEmail:a}),r.phase="verified",r.actualEmail=a;break}if(o=void 0,f?.aicode_scope_sign_out_attempted_at&&!f.token){r.error=m.getInstance().t("stateDb.permissionsSignOut"),r.phase="failed",await ae({...r,resultPath:t},"failed",{actualEmail:a??void 0,error:r.error});break}}catch{o=void 0}else if(!r.workerPid||!ve(r.workerPid)){await ae({...r,resultPath:t},"failed",{error:"Account switch worker stopped before completing the switch."}),r.phase="failed",r.error="Account switch worker stopped before completing the switch.";break}await new Promise(d=>setTimeout(d,e.pollIntervalMs??1e3))}if(r.phase!=="verified"&&r.phase!=="failed"){if(r.phase!=="awaitingVerification"&&r.workerPid&&ve(r.workerPid))return!1;r.phase="failed",r.error="Antigravity did not confirm the requested account after restart.",await ae({...r,resultPath:t},"failed",{actualEmail:a??void 0,error:r.error})}let c=m.getInstance();return r.phase==="verified"?M.window.showInformationMessage(c.t("stateDb.switchVerified",{email:r.email})):M.window.showErrorMessage(c.t("stateDb.switchVerificationFailed",{email:r.email,actual:a??r.actualEmail??c.t("statusBar.noAccount"),error:r.error??""})),await this.context?.globalState.update(i,r.operationId),r.phase==="verified"}findAntigravityExe(){let e=D.resolve(M.env.appRoot,"..",".."),t=process.platform==="win32"?["Antigravity IDE.exe","Antigravity.exe"].map(r=>D.join(e,r)):process.platform==="darwin"?["Electron","Antigravity","Antigravity IDE"].map(r=>D.join(e,"MacOS",r)):["antigravity-ide","antigravity","Antigravity"].map(r=>D.join(e,r));return/antigravity/i.test(D.basename(process.execPath))&&t.push(process.execPath),t.find(r=>P.existsSync(r))}};var b=x(require("vscode"));Ge();H();H();function Ne(s){if(typeof s!="string")return!1;try{let e=new URL(s);return e.protocol==="https:"&&!e.username&&!e.password&&["accounts.google.com","myaccount.google.com"].includes(e.hostname)}catch{return!1}}function gr(s){let e=new Date().toISOString();if(s.currentTier?.id||s.paidTier?.id)return{status:"eligible",checkedAt:e};let t=s.ineligibleTiers?.find(r=>r.tierId==="free-tier")??s.ineligibleTiers?.[0];return t?{status:t.reasonCode==="VALIDATION_REQUIRED"?"verificationRequired":"ineligible",reasonCode:t.reasonCode,reason:t.reasonMessage||t.validationErrorMessage,checkedAt:e,verificationUrl:Ne(t.validationUrl)?t.validationUrl:void 0}:{status:"unknown",checkedAt:e}}var Be=class{async check(e){let t=await te.request(V.LOAD_CODE_ASSIST,{method:"POST",accessToken:e,body:{metadata:{ideType:"ANTIGRAVITY"},mode:"FULL_ELIGIBILITY_CHECK"}});return gr(t)}};var $e=class s{constructor(e,t,r,i,n=new Be){this.authService=e;this.balanceService=t;this.accountRepo=r;this.stateDbService=i;this.eligibilityService=n}_onAccountsChanged=new b.EventEmitter;onAccountsChanged=this._onAccountsChanged.event;emitAccountsChanged(){this._onAccountsChanged.fire()}_lastRefreshTime=0;static REFRESH_COOLDOWN_MS=3e4;_isRefreshing=!1;_isSwitching=!1;_isAuthorizing=!1;_checkingAuthorizations;verificationUrls=new Map;async addAccountWorkflow(){let e=m.getInstance();try{await b.window.withProgress({location:b.ProgressLocation.Notification,title:e.t("auth.signingIn"),cancellable:!1},async t=>{let{tokens:r,profile:i}=await this.authService.login();t.report({message:e.t("common.loading")});let n=await this.balanceService.getBalanceInfo(r.accessToken),o=Math.floor(Date.now()/1e3)+r.expiresIn;await this.accountRepo.saveAccount({email:i.email,name:i.name,avatarUrl:i.picture,projectId:n.projectId,accessToken:r.accessToken,refreshToken:r.refreshToken,expiresAt:o,scopes:r.scopes});let a=G.getInstance(),c=n.hasError?"error":"active",l=0;if(!n.hasError){let g=Object.values(n.balances);l=g.reduce((u,f)=>u+(typeof f=="number"?f:f?.value||0),0),g.length>0&&l<=0?c="depleted":l<=a.getLowCreditThreshold()&&(c="low_balance")}if(await this.accountRepo.updateAccount(i.email,{balances:n.balances,plan:n.plan,status:c,...n.hasError?{}:{lastRefreshedAt:new Date().toISOString()}}),t.report({message:e.t("service.generatingDeviceProfile")}),!await this.accountRepo.getDeviceProfile(i.email)){let g=Oe();await this.accountRepo.storeDeviceProfile(i.email,g),p.getInstance().info(`Generated new device profile for ${i.email}`)}if(n.hasError)b.window.showWarningMessage(e.t("service.accountAddedErrorBalance",{email:i.email}));else{let g=Object.entries(n.balances).map(([u,f])=>`${u}: ${f}`).join(" | ");b.window.showInformationMessage(e.t("service.accountAddedSuccess",{email:i.email,balances:g}))}this._onAccountsChanged.fire()})}catch(t){p.getInstance().error("Add account workflow failed",t),b.window.showErrorMessage(e.t("service.accountAddError",{error:t.message}))}}async switchAccountWorkflow(e,t=!0){let r=m.getInstance();if(this._isSwitching||this._isAuthorizing)return b.window.showWarningMessage(r.t("stateDb.switchInProgress")),"cancelled";this._isSwitching=!0;try{return await b.window.withProgress({location:b.ProgressLocation.Notification,title:r.t("service.checkingSavedLogin",{email:e}),cancellable:!1},()=>this.prepareAccountSwitch(e,t))}catch(i){return p.getInstance().error(`Account switch preparation failed for ${e}`,i),b.window.showErrorMessage(r.t("service.switchFailed",{email:e})),"error"}finally{this._isSwitching=!1,this._onAccountsChanged.fire()}}async prepareAccountSwitch(e,t){let r=await this.accountRepo.getAccount(e);if(!r)return"error";let i=await this.accountRepo.getTokens(e);if(!i){let a=m.getInstance();return b.window.showErrorMessage(a.t("service.missingLoginData",{email:e})),"error"}{p.getInstance().info(`Refreshing and validating the target account before switching: ${e}`);try{let a=await this.authService.refreshAccessToken(i.refreshToken);i={accessToken:a.accessToken,refreshToken:a.refreshToken,expiresAt:Math.floor(Date.now()/1e3)+a.expiresIn,scopes:a.scopes};let c=await this.authService.fetchUserProfile(i.accessToken);if(c.email.toLowerCase()!==r.email.toLowerCase()){let l=m.getInstance();return b.window.showErrorMessage(l.t("service.reAuthEmailMismatch",{actual:c.email,expected:r.email})),"error"}if(await this.accountRepo.storeTokens(e,i),await this.accountRepo.updateAccount(e,{name:c.name,...c.picture?{avatarUrl:c.picture}:{},...r.status==="token_expired"?{status:"active"}:{}}),r.name=c.name,c.picture&&(r.avatarUrl=c.picture),this.stateDbService.requiresAICodeScope(e)&&!i.scopes?.includes(T.AICODE_SCOPE)){let l=m.getInstance();return p.getInstance().info(`Activation requires updated Google permissions for ${e}; browser sign-in remains a separate action.`),b.window.showWarningMessage(l.t("service.permissionsRequired",{email:e})),"authorizationRequired"}if(this.stateDbService.requiresAICodeScope(e)){let l=await this.checkEligibility(e,i.accessToken);if(l.status!=="eligible"){let d=m.getInstance();return b.window.showWarningMessage(d.t(l.status==="verificationRequired"?"service.accountVerificationRequired":l.status==="unknown"?"service.eligibilityUnknown":"service.accountNotEligible",{email:e,reason:l.reason??""})),"eligibilityRequired"}}p.getInstance().info(`Token refreshed successfully for ${e}`)}catch(a){p.getInstance().error(`Failed to refresh token for ${e}`,a);let c=m.getInstance(),l=a instanceof ee&&a.oauthError==="invalid_grant";return b.window.showErrorMessage(c.t(l?"service.sessionExpiredFailed":"service.loginCheckFailed",{email:e,error:a?.message??""})),l&&await this.accountRepo.updateAccount(e,{status:"token_expired"}),"error"}}let n=await this.accountRepo.getDeviceProfile(e);if(!n)p.getInstance().info(`No device profile found for ${e}. Generating one now...`),n=Oe(),await this.accountRepo.storeDeviceProfile(e,n);else if(!n.firstSessionDate){let{generatePlausibleFirstSessionDate:a}=await Promise.resolve().then(()=>(Ge(),_t));n.firstSessionDate=a(),await this.accountRepo.storeDeviceProfile(e,n),p.getInstance().info(`Migrated device profile for ${e}: added firstSessionDate.`)}let o=await this.stateDbService.injectAccountState(r,i,n,t);if(o==="error"){let a=m.getInstance();b.window.showErrorMessage(a.t("service.switchFailed",{email:e}))}return o}async getAccountAuthorizationStatus(e){let t=await this.accountRepo.getAccount(e),r=await this.accountRepo.getTokens(e);return!r||t?.status==="token_expired"?"needsLogin":this.stateDbService.requiresAICodeScope(e)?r.scopes?r.scopes.includes(T.AICODE_SCOPE)?"ready":"needsPermissions":"unknown":"ready"}async checkEligibility(e,t){let r=await this.eligibilityService.check(t),{verificationUrl:i,...n}=r;return Ne(i)?this.verificationUrls.set(e,i):this.verificationUrls.delete(e),await this.accountRepo.updateAccount(e,{eligibility:n}),r}async verifyAccountEligibilityWorkflow(e,t=!0){let r=m.getInstance();if(this._isSwitching||this._isAuthorizing){b.window.showWarningMessage(r.t("stateDb.switchInProgress"));return}this._isAuthorizing=!0;try{let i=await this.accountRepo.getTokens(e);if(!i)throw new Error(r.t("service.missingLoginData",{email:e}));let n=await this.authService.refreshAccessToken(i.refreshToken),o=await this.authService.fetchUserProfile(n.accessToken);if(o.email.toLowerCase()!==e.toLowerCase())throw new Error(r.t("service.reAuthEmailMismatch",{expected:e,actual:o.email}));let a={accessToken:n.accessToken,refreshToken:n.refreshToken,expiresAt:Math.floor(Date.now()/1e3)+n.expiresIn,scopes:n.scopes};await this.accountRepo.storeTokensIfUnchanged(e,a,i);let c=await this.checkEligibility(e,a.accessToken);if(c.status==="eligible")b.window.showInformationMessage(r.t("service.accountEligibilityReady",{email:e}));else if(t&&c.status==="verificationRequired"&&Ne(c.verificationUrl)){b.window.showInformationMessage(r.t("service.completeAccountVerification",{email:e}));let l=new URL(c.verificationUrl);l.searchParams.get("authuser")||l.searchParams.set("authuser",e),await b.env.openExternal(b.Uri.parse(l.toString()))}else b.window.showWarningMessage(r.t("service.accountNotEligible",{email:e,reason:c.reason??""}))}catch(i){p.getInstance().error(`Could not check Antigravity eligibility for ${e}`,i),b.window.showErrorMessage(r.t("service.loginCheckFailed",{email:e,error:i instanceof Error?i.message:""}))}finally{this._isAuthorizing=!1,this._onAccountsChanged.fire()}}async checkSavedAuthorizations(e=!1){if(!(this._checkingAuthorizations&&(await this._checkingAuthorizations,!e))){this._checkingAuthorizations=this.checkUnknownAuthorizations(e);try{await this._checkingAuthorizations}finally{this._checkingAuthorizations=void 0}}}async checkUnknownAuthorizations(e){let t=await this.accountRepo.getAllAccounts(),r=!1,i=[];await Promise.all(t.map(async n=>{let o=await this.getAccountAuthorizationStatus(n.email),a=await this.accountRepo.getTokens(n.email);if(a){if(!e&&o==="ready"&&a.expiresAt>Math.floor(Date.now()/1e3)+300){if(this.stateDbService.requiresAICodeScope(n.email)&&(!n.eligibility||Date.now()-Date.parse(n.eligibility.checkedAt)>5*60*1e3))try{await this.checkEligibility(n.email,a.accessToken),r=!0}catch{p.getInstance().warn(`Could not check Antigravity eligibility for ${n.email}.`)}return}try{let c=await this.authService.refreshAccessToken(a.refreshToken);if((await this.authService.fetchUserProfile(c.accessToken)).email.toLowerCase()!==n.email.toLowerCase()){p.getInstance().warn(`Saved login identity differs from ${n.email}; it was not updated.`),i.push({email:n.email,status:"token_expired"});return}let d={accessToken:c.accessToken,refreshToken:c.refreshToken,expiresAt:Math.floor(Date.now()/1e3)+c.expiresIn,scopes:c.scopes};if(!await this.accountRepo.storeTokensIfUnchanged(n.email,d,a))return;r=!0,this.stateDbService.requiresAICodeScope(n.email)&&d.scopes?.includes(T.AICODE_SCOPE)&&await this.checkEligibility(n.email,d.accessToken),n.status==="token_expired"&&i.push({email:n.email,status:"active"}),p.getInstance().info(`Checked saved authorization for ${n.email}: ${d.scopes?.includes(T.AICODE_SCOPE)?"ready":"needsPermissions"}.`)}catch(c){c instanceof ee&&c.oauthError==="invalid_grant"&&i.push({email:n.email,status:"token_expired"}),p.getInstance().warn(`Could not check saved authorization for ${n.email}; keeping existing credentials.`)}}}));for(let n of i)await this.accountRepo.updateAccount(n.email,{status:n.status}),r=!0;r&&this._onAccountsChanged.fire()}async verifyAccountSwitchOnStartup(){try{await this.stateDbService.verifyPendingSwitch()}catch(e){p.getInstance().error("Failed to verify the account switch after restart",e)}this._onAccountsChanged.fire()}async getActiveAntigravityEmail(){try{return await this.stateDbService.readCurrentAntigravityEmail()}catch(e){p.getInstance().error("Failed to read active account from Antigravity",e);return}}async refreshBalancesWorkflow(e=!0,t){if(this._isRefreshing){if(p.getInstance().info("Refresh already in progress, ignoring duplicate request."),e){let n=m.getInstance();b.window.showInformationMessage(n.t("service.refreshInProgress"))}return}let r=Date.now(),i=r-this._lastRefreshTime;if(i<s.REFRESH_COOLDOWN_MS){let n=Math.ceil((s.REFRESH_COOLDOWN_MS-i)/1e3);if(p.getInstance().info(`Refresh cooldown active. ${n}s remaining.`),e){let o=m.getInstance();b.window.showInformationMessage(o.t("service.refreshCooldown",{seconds:n}))}return}this._isRefreshing=!0,this._lastRefreshTime=r;try{let n=await this.accountRepo.getAllAccounts();if(n.length===0){this._isRefreshing=!1;return}if(t?.onlyEmails&&t.onlyEmails.length>0){let g=new Set(t.onlyEmails.map(u=>u.toLowerCase()));if(n=n.filter(u=>g.has(u.email.toLowerCase())),n.length===0){this._isRefreshing=!1;return}}if(t?.orderedEmails&&t.orderedEmails.length>0){let g=t.orderedEmails.map(u=>u.toLowerCase());n=[...n].sort((u,f)=>{let y=g.indexOf(u.email.toLowerCase()),w=g.indexOf(f.email.toLowerCase()),A=y===-1?g.length:y,S=w===-1?g.length:w;return A-S})}let o=0,a=0,c=G.getInstance(),l=0;for(let g of n){if(t?.signal?.aborted){p.getInstance().info("Refresh cancelled by user.");break}if(l>0){let A=Math.floor(Math.random()*3801)+200;if(p.getInstance().debug(`Anti-ban: Sleeping for ${A}ms before refreshing ${g.email}`),await new Promise(S=>{let h=setTimeout(S,A);t?.signal?.addEventListener("abort",()=>{clearTimeout(h),S(void 0)},{once:!0})}),t?.signal?.aborted){p.getInstance().info("Refresh cancelled during anti-ban delay.");break}}l++,t?.onAccountStart?.(g.email);let u=await this.accountRepo.getTokens(g.email);if(!u){t?.onAccountDone?.(g.email);continue}let f=Math.floor(Date.now()/1e3);if(u.expiresAt<f+300)try{let A={...u},S=await this.authService.refreshAccessToken(u.refreshToken),h={accessToken:S.accessToken,refreshToken:S.refreshToken,expiresAt:Math.floor(Date.now()/1e3)+S.expiresIn,scopes:S.scopes};if(u=await this.accountRepo.storeTokensIfUnchanged(g.email,h,A)?h:await this.accountRepo.getTokens(g.email),!u)continue}catch(A){p.getInstance().warn(`Skipping balance fetch for ${g.email} due to expired token.`);let S=A instanceof ee&&A.oauthError==="invalid_grant"?"token_expired":"error";await this.accountRepo.updateAccount(g.email,{status:S}),t?.onAccountDone?.(g.email,void 0,S);continue}if(t?.signal?.aborted){p.getInstance().info("Refresh cancelled by user before API call.");break}let y=await this.balanceService.getBalanceInfo(u.accessToken,g.projectId),w=y.hasError?"error":"active";if(y.hasError)a++;else{let A=Object.values(y.balances),S=A.reduce((h,C)=>h+(typeof C=="number"?C:C?.value||0),0);A.length>0&&S<=0?w="depleted":S<=c.getLowCreditThreshold()&&(w="low_balance"),o++}await this.accountRepo.updateAccount(g.email,{balances:y.balances,plan:y.plan,...y.projectId?{projectId:y.projectId}:{},status:w,...y.hasError?{}:{lastRefreshedAt:new Date().toISOString()}}),t?.onAccountDone?.(g.email,y.balances,w)}let d=!!t?.signal?.aborted;if(d){if(e){let g=m.getInstance();b.window.showInformationMessage(g.t("accounts.refreshCancelled"))}}else if(e&&a>0)b.window.showWarningMessage(m.getInstance().t("notifications.refreshFailed",{count:a}));else if(e&&o>0){let g=m.getInstance();b.window.showInformationMessage(g.t("notifications.refreshComplete"))}!d&&a===0&&o>0&&await this.accountRepo.setBalancesLastRefreshed(Date.now()),t?.onComplete?.(),this._onAccountsChanged.fire()}finally{this._isRefreshing=!1}}async refreshSingleAccountBalance(e,t){let r=await this.accountRepo.getAccount(e);if(!r)return;t?.onStart?.(e);let i=await this.accountRepo.getTokens(e);if(!i){t?.onDone?.(e);return}let n=Math.floor(Date.now()/1e3);if(i.expiresAt<n+300)try{let l={...i},d=await this.authService.refreshAccessToken(i.refreshToken),g={accessToken:d.accessToken,refreshToken:d.refreshToken,expiresAt:Math.floor(Date.now()/1e3)+d.expiresIn,scopes:d.scopes};if(i=await this.accountRepo.storeTokensIfUnchanged(e,g,l)?g:await this.accountRepo.getTokens(e),!i){t?.onDone?.(e);return}}catch(l){p.getInstance().warn(`Skipping balance fetch for ${e}: expired token.`);let d=l instanceof ee&&l.oauthError==="invalid_grant"?"token_expired":"error";await this.accountRepo.updateAccount(e,{status:d}),t?.onDone?.(e,void 0,d);return}let o=G.getInstance(),a=await this.balanceService.getBalanceInfo(i.accessToken,r.projectId),c=a.hasError?"error":"active";if(!a.hasError){let l=Object.values(a.balances),d=l.reduce((g,u)=>g+(typeof u=="number"?u:u?.value||0),0);l.length>0&&d<=0?c="depleted":d<=o.getLowCreditThreshold()&&(c="low_balance")}await this.accountRepo.updateAccount(e,{balances:a.balances,plan:a.plan,...a.projectId?{projectId:a.projectId}:{},status:c,...a.hasError?{}:{lastRefreshedAt:new Date().toISOString()}}),t?.onDone?.(e,a.balances,c),a.hasError||await this.accountRepo.setBalancesLastRefreshed(Date.now())}async reAuthenticateWorkflow(e){let t=m.getInstance();if(this._isSwitching||this._isAuthorizing){b.window.showWarningMessage(t.t("stateDb.switchInProgress"));return}this._isAuthorizing=!0;try{await b.window.withProgress({location:b.ProgressLocation.Notification,title:t.t("auth.reAuthenticating",{email:e}),cancellable:!1},async r=>{let{tokens:i,profile:n}=await this.authService.login(e);if(n.email.toLowerCase()!==e.toLowerCase())throw new Error(t.t("service.reAuthEmailMismatch",{expected:e,actual:n.email}));if(this.stateDbService.requiresAICodeScope(e)&&!i.scopes?.includes(T.AICODE_SCOPE))throw new Error(t.t("authService.missingPermissions"));r.report({message:t.t("common.loading")});let o=Math.floor(Date.now()/1e3)+i.expiresIn;if(await this.accountRepo.storeTokens(e,{accessToken:i.accessToken,refreshToken:i.refreshToken,expiresAt:o,scopes:i.scopes}),n.picture&&await this.accountRepo.updateAccount(e,{avatarUrl:n.picture}),await this.accountRepo.updateAccount(e,{status:"active"}),this.stateDbService.requiresAICodeScope(e))try{await this.checkEligibility(e,i.accessToken)}catch{p.getInstance().warn(`Saved Google authorization for ${e}, but Antigravity eligibility could not be checked yet.`)}p.getInstance().info(`Successfully re-authenticated ${e}`),b.window.showInformationMessage(t.t("service.reAuthSuccess",{email:e})),this._onAccountsChanged.fire(),this.refreshBalancesWorkflow(!1).catch(()=>{})})}catch(r){p.getInstance().error(`Re-authentication failed for ${e}`,r),b.window.showErrorMessage(t.t("service.reAuthFailed",{email:e,error:r.message}))}finally{this._isAuthorizing=!1}}async removeAccountWorkflow(e){let t=m.getInstance(),r=t.t("common.delete");await b.window.showWarningMessage(t.t("accounts.confirmDelete")+` (${e})`,{modal:!0,detail:t.t("accounts.deleteWarning")},r)===r&&(await this.accountRepo.removeAccount(e),b.window.showInformationMessage(t.t("service.accountRemoved",{email:e})),this._onAccountsChanged.fire())}};var ge=x(require("vscode"));var Ue=class{constructor(e,t){this.accountRepo=e;this.accountService=t;this.statusBarItem=ge.window.createStatusBarItem(ge.StatusBarAlignment.Right,100),this.statusBarItem.command="ag-multi.switchAccount",this.update()}statusBarItem;async update(){let e=await this.accountService.getActiveAntigravityEmail(),t=m.getInstance();if(e===void 0)return;if(!e){this.statusBarItem.text=`$(account) ${t.t("statusBar.noAccount")}`,this.statusBarItem.tooltip=t.t("statusBar.tooltip"),this.statusBarItem.backgroundColor=void 0,this.statusBarItem.show();return}let r=await this.accountRepo.getAccount(e)||(await this.accountRepo.getAllAccounts()).find(l=>l.email.toLowerCase()===e.toLowerCase())||null;if(!r){this.statusBarItem.hide();return}let i=r.alias||r.email.split("@")[0],{models:n,credits:o}=this.filterBalances(r.balances),a="?";(n.length>0||o.length>0)&&(a=[...o.map(d=>d.value),...n.map(d=>d.value)].map(d=>d.toLocaleString()).join("/")),this.statusBarItem.text=`$(hubot) ${i} | \u{1F4B0} ${a}`;let c="No balance data";if(n.length>0||o.length>0){let l=[];for(let d of o)l.push(`\u{1F4B3} ${d.key}: ${d.value.toLocaleString()}`);for(let d of n){let g=d.resetTime?` (reset: ${new Date(d.resetTime).toLocaleDateString()})`:"";l.push(`\u{1F916} ${d.key}: ${d.value}%${g}`)}c=l.join(`
`)}this.statusBarItem.tooltip=`${r.email}
${c}

${t.t("statusBar.tooltip")}`,r.status==="depleted"||r.status==="error"||r.status==="token_expired"?this.statusBarItem.backgroundColor=new ge.ThemeColor("statusBarItem.errorBackground"):r.status==="low_balance"?this.statusBarItem.backgroundColor=new ge.ThemeColor("statusBarItem.warningBackground"):this.statusBarItem.backgroundColor=void 0,this.statusBarItem.show()}filterBalances(e){if(!e||Object.keys(e).length===0)return{models:[],credits:[]};let t=[],r=[];for(let[l,d]of Object.entries(e)){if(!l)continue;let g=l.toLowerCase();if(typeof d=="object"&&d!==null&&"value"in d)r.push({key:l,lowerKey:g,value:d.value,resetTime:d.resetTime});else{let u=typeof d=="number"?d:Number(d);t.push({key:l,value:u})}}let n=r.filter(l=>!l.lowerKey.startsWith("chat")&&!l.lowerKey.startsWith("tap")&&!l.lowerKey.startsWith("tab")).filter(l=>!l.lowerKey.includes("gemini-2.5")),o=new Map;for(let l of n){let d=l.lowerKey.replace(/-(?:low|high)$/,"");o.has(d)||o.set(d,{key:d,value:l.value,resetTime:l.resetTime})}let a=new Map;for(let[l,d]of o)l.match(/[-_\s]?lite$/i)||a.set(l,d);let c=Array.from(a.values());return c.sort((l,d)=>{let g=l.value<20,u=d.value<20;return g&&!u?1:!g&&u?-1:l.value!==d.value?d.value-l.value:0}),{models:c,credits:t}}dispose(){this.statusBarItem.dispose()}};var v=x(require("vscode")),Ot=x(require("path")),Bt=x(require("os"));var j=x(require("crypto")),Dt=x(require("vscode")),me=class{static ALGORITHM="aes-256-gcm";static SALT="antigravity_hub_secure_salt_v1";static ITERATIONS=1e5;static KEY_LENGTH=32;static getEncryptionKey(){let e=Dt.env.machineId;return j.pbkdf2Sync(e,this.SALT,this.ITERATIONS,this.KEY_LENGTH,"sha256")}static encrypt(e){let t=j.randomBytes(12),r=this.getEncryptionKey(),i=j.createCipheriv(this.ALGORITHM,r,t),n=i.update(e,"utf8","hex");n+=i.final("hex");let o=i.getAuthTag().toString("hex");return`${t.toString("hex")}:${o}:${n}`}static decrypt(e){let t=e.split(":");if(t.length!==3)throw new Error("Invalid encrypted data format. Expected iv:authTag:data");let r=Buffer.from(t[0],"hex"),i=Buffer.from(t[1],"hex"),n=t[2],o=this.getEncryptionKey(),a=j.createDecipheriv(this.ALGORITHM,o,r);a.setAuthTag(i);let c=a.update(n,"hex","utf8");return c+=a.final("utf8"),c}static deriveKeyFromPassword(e,t){return j.pbkdf2Sync(e,t,this.ITERATIONS,this.KEY_LENGTH,"sha512")}static encryptWithPassword(e,t){let r=j.randomBytes(32),i=j.randomBytes(12),n=this.deriveKeyFromPassword(t,r),o=j.createCipheriv(this.ALGORITHM,n,i),a=o.update(e,"utf8","hex");a+=o.final("hex");let c=o.getAuthTag().toString("hex");return`${r.toString("hex")}:${i.toString("hex")}:${c}:${a}`}static decryptWithPassword(e,t){let r=e.split(":");if(r.length!==4)throw new Error("Invalid encrypted backup format.");let i=Buffer.from(r[0],"hex"),n=Buffer.from(r[1],"hex"),o=Buffer.from(r[2],"hex"),a=r[3],c=this.deriveKeyFromPassword(t,i),l=j.createDecipheriv(this.ALGORITHM,c,n);l.setAuthTag(o);let d=l.update(a,"hex","utf8");return d+=l.final("utf8"),d}};var we=class{constructor(e,t,r){this.extensionUri=e;this.accountRepo=t;this.accountService=r;this.accountService.onAccountsChanged(()=>{this.detectAndPinActiveAccount().then(()=>this.refresh())})}static viewType="ag-multi.accountsView";_view;_pinnedActiveEmail=null;_searchQuery="";_refreshAbortController=null;resolveWebviewView(e,t,r){let i=m.getInstance();if(this._view=e,e.webview.options={enableScripts:!0,localResourceRoots:[this.extensionUri]},e.webview.onDidReceiveMessage(async n=>{switch(n.command){case"addAccount":v.commands.executeCommand("ag-multi.addAccount");break;case"switchAccount":if(n.email){let o=!1;try{o=await this.accountService.switchAccountWorkflow(n.email,!0)==="scheduled"}finally{o||this._view?.webview.postMessage({command:"accountActionFinished",email:n.email})}}break;case"deleteAccount":n.email&&await this.accountService.removeAccountWorkflow(n.email);break;case"reAuthenticate":if(n.email)try{await this.accountService.reAuthenticateWorkflow(n.email)}finally{this._view?.webview.postMessage({command:"accountActionFinished",email:n.email})}break;case"verifyEligibility":case"checkEligibility":if(n.email)try{await this.accountService.verifyAccountEligibilityWorkflow(n.email,n.command==="verifyEligibility")}finally{this._view?.webview.postMessage({command:"accountActionFinished",email:n.email})}break;case"refreshAccounts":if(n.filteredEmails&&n.filteredEmails.length===0)break;await this.handleProgressiveRefresh(!0,n.filteredEmails||void 0);break;case"searchChanged":this._searchQuery=n.query||"";break;case"cancelRefresh":this._refreshAbortController&&(this._refreshAbortController.abort(),this._refreshAbortController=null,p.getInstance().info("Refresh abort signal sent by user."));break;case"switchModel":n.email&&n.modelKey&&(await this.accountRepo.setPreferredModel(n.modelKey),this._view?.webview.postMessage({command:"modelSwitched",email:n.email,modelKey:n.modelKey}),this.refresh());break;case"exportAccounts":await this.handleExport();break;case"importAccounts":await this.handleImport();break;case"saveSettings":n.preferredModel!==void 0&&await this.accountRepo.setPreferredModel(n.preferredModel),n.autoRefreshEnabled!==void 0&&await v.workspace.getConfiguration("agMulti").update("autoRefreshEnabled",n.autoRefreshEnabled,v.ConfigurationTarget.Global),n.refreshIntervalMinutes!==void 0&&await v.workspace.getConfiguration("agMulti").update("refreshIntervalMinutes",n.refreshIntervalMinutes,v.ConfigurationTarget.Global),n.language!==void 0?v.workspace.getConfiguration("agMulti").get("language")!==n.language?(await v.workspace.getConfiguration("agMulti").update("language",n.language,v.ConfigurationTarget.Global),setTimeout(()=>{this.refresh()},150)):this.refresh():this.refresh();break}}),!this.isAntigravityEditor()){this.refresh();return}this.detectAndPinActiveAccount().then(()=>this.refresh()).then(async()=>{if((await this.accountRepo.getAllAccounts()).length===0)return;await this.accountService.checkSavedAuthorizations();let o=G.getInstance();if(o.isAutoRefreshEnabled()){let a=await this.accountRepo.getBalancesLastRefreshed(),c=Date.now(),l=o.getRefreshIntervalMinutes()*60*1e3;c-a>l&&await this.handleProgressiveRefresh(!0)}else await this.handleActiveAccountRefresh()})}isAntigravityEditor(){return v.env.appName.toLowerCase().includes("antigravity")}async refresh(){this._view&&(this._view.webview.html=await this._getHtmlForWebview(this._view.webview))}async detectAndPinActiveAccount(){let e=await this.accountRepo.getAllAccounts();if(e.length===0){this._pinnedActiveEmail=null;return}let t=await this.accountService.getActiveAntigravityEmail();if(t===void 0){p.getInstance().info("Failed to read active email, preserving current pin.");return}if(!t){this._pinnedActiveEmail=null;return}let r=t.toLowerCase();e.some(n=>n.email.toLowerCase()===r)?(this._pinnedActiveEmail=r,p.getInstance().info(`Pinned active account: ${t}`)):(this._pinnedActiveEmail=null,p.getInstance().info(`Active Antigravity email "${t}" does not match any stored account.`))}async handleProgressiveRefresh(e=!0,t){await this.detectAndPinActiveAccount(),await this.refresh();let r=await this.getDisplayOrderEmails();if(t&&t.length>0){let a=new Set(t.map(c=>c.toLowerCase()));r=r.filter(c=>a.has(c.toLowerCase()))}let i=r.length,n=0;this._refreshAbortController=new AbortController;let o=this._refreshAbortController.signal;this._view?.webview.postMessage({command:"refreshStarted",totalAccounts:i});try{await this.accountService.refreshBalancesWorkflow(e,{signal:o,orderedEmails:r,onlyEmails:t,onAccountStart:a=>{n++,this._view?.webview.postMessage({command:"accountRefreshStart",email:a,currentIndex:n,totalAccounts:i})},onAccountDone:(a,c,l)=>{this._view?.webview.postMessage({command:"accountRefreshDone",email:a,balances:c,status:l})},onComplete:()=>{this.refresh()}})}finally{this._refreshAbortController=null;let a=!!o.aborted;this._view?.webview.postMessage({command:"refreshFinished",wasCancelled:a})}}async handleActiveAccountRefresh(){if(!this._pinnedActiveEmail)return;let t=(await this.accountRepo.getAllAccounts()).find(i=>i.email.toLowerCase()===this._pinnedActiveEmail);if(!t)return;let r=5*60*1e3;if(t.lastRefreshedAt){let i=new Date(t.lastRefreshedAt).getTime();if(Date.now()-i<=r)return}this._view?.webview.postMessage({command:"refreshStarted",totalAccounts:1}),await this.accountService.refreshSingleAccountBalance(t.email,{onStart:i=>{this._view?.webview.postMessage({command:"accountRefreshStart",email:i,currentIndex:1,totalAccounts:1})},onDone:(i,n,o)=>{this._view?.webview.postMessage({command:"accountRefreshDone",email:i,balances:n,status:o})}}),this._view?.webview.postMessage({command:"refreshFinished",wasCancelled:!1}),await this.refresh()}async getDisplayOrderEmails(){let e=await this.accountRepo.getAccountSummaries(),t=this._pinnedActiveEmail;e.forEach(n=>{n.isActive=t!==null&&n.email.toLowerCase()===t});let i=await this.accountRepo.getPreferredModel()||"";return e.sort((n,o)=>{if(n.isActive&&!o.isActive)return-1;if(!n.isActive&&o.isActive)return 1;if(i){let a=this.getModelBalanceValue(n.balances,i);return this.getModelBalanceValue(o.balances,i)-a}return 0}),e.map(n=>n.email)}async handleExport(){let e=p.getInstance(),t=m.getInstance();try{let r=await this.accountRepo.getAllAccounts();if(r.length===0){v.window.showWarningMessage(t.t("accounts.noExportAccounts"));return}let i=await v.window.showInputBox({prompt:t.t("accounts.exportPasswordPrompt"),password:!0,placeHolder:t.t("accounts.exportPasswordPlaceholder"),validateInput:w=>{if(!w||w.length<6)return t.t("accounts.passwordTooShort")}});if(!i)return;if(await v.window.showInputBox({prompt:t.t("accounts.exportPasswordConfirm"),password:!0,placeHolder:t.t("accounts.exportPasswordPlaceholder")})!==i){v.window.showErrorMessage(t.t("accounts.passwordMismatch"));return}this._view?.webview.postMessage({command:"showLoading",text:t.t("accounts.preparingExport")});let o=[];for(let w of r){let A=await this.accountRepo.getTokens(w.email),S=await this.accountRepo.getDeviceProfile(w.email);if(!A){e.info(`Skipping export for ${w.email}: no tokens found.`);continue}o.push({email:w.email,account:w,tokens:A,deviceProfile:S})}if(o.length===0){this._view?.webview.postMessage({command:"hideLoading"}),v.window.showWarningMessage(t.t("accounts.noValidExportData"));return}let a={_format:"ag-multi-backup",_version:2,exportedAt:new Date().toISOString(),accounts:o},c=JSON.stringify(a),d={_format:"ag-multi-backup",_version:2,encrypted:me.encryptWithPassword(c,i)},g=v.workspace.workspaceFolders?.[0]?.uri,u=g?v.Uri.joinPath(g,"ag-multi-backup.json"):v.Uri.file(Ot.join(Bt.homedir(),"Desktop","ag-multi-backup.json")),f=await v.window.showSaveDialog({defaultUri:u,filters:{"JSON Files":["json"]},title:t.t("accounts.saveBackup")});if(this._view?.webview.postMessage({command:"hideLoading"}),!f)return;require("fs").writeFileSync(f.fsPath,JSON.stringify(d),"utf-8"),e.info(`Exported ${o.length} accounts (encrypted) to ${f.fsPath}`),v.window.showInformationMessage(t.t("accounts.exportSuccess",{count:o.length}))}catch(r){this._view?.webview.postMessage({command:"hideLoading"}),e.error("Export failed",r),v.window.showErrorMessage(t.t("accounts.exportFailed",{error:r.message}))}}async handleImport(){let e=p.getInstance(),t=m.getInstance();try{let r=await v.window.showOpenDialog({canSelectMany:!1,filters:{"JSON Files":["json"]},title:t.t("accounts.selectBackup")});if(!r||r.length===0)return;this._view?.webview.postMessage({command:"showLoading",text:t.t("accounts.verifyingFile")});let n=require("fs").readFileSync(r[0].fsPath,"utf-8"),o;try{let u=JSON.parse(n);if(u._format==="ag-multi-backup"&&u._version===2&&u.encrypted){let f=await v.window.showInputBox({prompt:t.t("accounts.importPasswordPrompt"),password:!0,placeHolder:t.t("accounts.importPasswordPlaceholder")});if(!f){this._view?.webview.postMessage({command:"hideLoading"});return}try{let y=me.decryptWithPassword(u.encrypted,f);o=JSON.parse(y)}catch{this._view?.webview.postMessage({command:"hideLoading"}),v.window.showErrorMessage(t.t("accounts.wrongPassword"));return}}else if(u._format==="ag-multi-backup"&&u._version===1)v.window.showWarningMessage(t.t("accounts.legacyFormatWarning")),o=u,o._version=2;else if(u._format==="ag-multi-backup")if(u._version===2&&u.encrypted){let f=await v.window.showInputBox({prompt:t.t("accounts.importPasswordPrompt"),password:!0,placeHolder:t.t("accounts.importPasswordPlaceholder")});if(!f){this._view?.webview.postMessage({command:"hideLoading"});return}try{let y=me.decryptWithPassword(u.encrypted,f);o=JSON.parse(y)}catch{this._view?.webview.postMessage({command:"hideLoading"}),v.window.showErrorMessage(t.t("accounts.wrongPassword"));return}}else o=u;else throw new Error("Unknown format")}catch{try{let f=Buffer.from(n,"base64").toString("utf-8"),y=JSON.parse(f);if((y._format==="ag-multi-backup"||y._format==="ag-multi-backup")&&y._version===1)v.window.showWarningMessage(t.t("accounts.legacyFormatWarning")),o=y;else{this._view?.webview.postMessage({command:"hideLoading"}),v.window.showErrorMessage(t.t("accounts.invalidFile"));return}}catch{this._view?.webview.postMessage({command:"hideLoading"}),v.window.showErrorMessage(t.t("accounts.invalidFile"));return}}if(o._format!=="ag-multi-backup"&&o._format!=="ag-multi-backup"||!Array.isArray(o.accounts)||o.accounts.length===0){this._view?.webview.postMessage({command:"hideLoading"}),v.window.showErrorMessage(t.t("accounts.noBackupData"));return}for(let u of o.accounts)if(!u.email||!u.account||!u.tokens||!u.tokens.accessToken||!u.tokens.refreshToken){this._view?.webview.postMessage({command:"hideLoading"}),v.window.showErrorMessage(t.t("accounts.incompleteAccount",{email:u.email||t.t("webview.unspecified")}));return}this._view?.webview.postMessage({command:"showLoading",text:t.t("accounts.importingAccounts")});let a=await this.accountRepo.getAllAccounts(),c=new Set(a.map(u=>u.email)),l=0,d=0;for(let u of o.accounts){if(c.has(u.email)){e.info(`Import: Skipping ${u.email} (already exists).`),d++;continue}await this.accountRepo.saveAccount({email:u.account.email,name:u.account.name,avatarUrl:u.account.avatarUrl,projectId:u.account.projectId,accessToken:u.tokens.accessToken,refreshToken:u.tokens.refreshToken,expiresAt:u.tokens.expiresAt,scopes:u.tokens.scopes}),await this.accountRepo.updateAccount(u.email,{balances:u.account.balances||{},plan:u.account.plan,status:u.account.status,alias:u.account.alias,hasDeviceProfile:!!u.deviceProfile}),u.deviceProfile&&await this.accountRepo.storeDeviceProfile(u.email,u.deviceProfile),l++,e.info(`Import: Added ${u.email}.`)}this._view?.webview.postMessage({command:"hideLoading"});let g=t.t("accounts.importSuccess",{count:l});d>0&&(g+=t.t("accounts.importSkipped",{count:d})),v.window.showInformationMessage(g),this.accountService.emitAccountsChanged(),this.refresh(),l>0&&(e.info("Starting silent balance refresh for imported accounts..."),this.accountService.refreshBalancesWorkflow(!1).catch(()=>{}))}catch(r){this._view?.webview.postMessage({command:"hideLoading"}),e.error("Import failed",r),v.window.showErrorMessage(t.t("accounts.importFailed",{error:r.message}))}}async _getHtmlForWebview(e){let t=m.getInstance(),r=t.isRtl();if(!this.isAntigravityEditor()){let h=e.asWebviewUri(v.Uri.joinPath(this.extensionUri,"resources","icons","brand-logo.svg"));return`<!DOCTYPE html>
      <html lang="${t.getLocale()}" dir="${r?"rtl":"ltr"}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            margin: 0; padding: 24px;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            min-height: 80vh;
            font-family: var(--vscode-font-family, 'Segoe UI', sans-serif);
            color: var(--vscode-foreground);
            background: transparent;
            text-align: center;
          }
          .logo { width: 72px; height: 72px; margin-bottom: 20px; opacity: 0.85; }
          .title { font-size: 1.1rem; font-weight: 600; margin-bottom: 8px; }
          .message { font-size: 0.88rem; opacity: 0.7; line-height: 1.5; margin-bottom: 24px; max-width: 280px; }
          .download-btn {
            display: inline-flex; align-items: center; gap: 6px;
            padding: 10px 20px; border: none; border-radius: 6px;
            background: var(--vscode-button-background, #4f46e5);
            color: var(--vscode-button-foreground, #fff);
            font-size: 0.9rem; font-weight: 500; cursor: pointer;
            text-decoration: none; transition: opacity 0.2s;
          }
          .download-btn:hover { opacity: 0.85; }
        </style>
      </head>
      <body>
        <img src="${h}" class="logo" alt="Antigravity">
        <div class="title">${t.t("webview.notAntigravityTitle")}</div>
        <div class="message">${t.t("webview.notAntigravityMessage")}</div>
        <a class="download-btn" href="https://antigravity.google/">
          ${t.t("webview.downloadAntigravity")}
        </a>
      </body>
      </html>`}let i=v.workspace.getConfiguration("agMulti").get("language","auto"),n=v.workspace.getConfiguration("agMulti").get("autoRefreshEnabled",!0),o=v.workspace.getConfiguration("agMulti").get("refreshIntervalMinutes",15),a=await this.accountRepo.getAccountSummaries(),c=new Map(await Promise.all(a.map(async h=>[h.email,await this.accountService.getAccountAuthorizationStatus(h.email)]))),l=e.asWebviewUri(v.Uri.joinPath(this.extensionUri,"resources","icons","brand-logo.svg")),d=e.asWebviewUri(v.Uri.joinPath(this.extensionUri,"resources","icons","only_logo.png")),g=this._pinnedActiveEmail;a.forEach(h=>{h.isActive=g!==null&&h.email.toLowerCase()===g});let u=[],f=a.find(h=>h.balances&&Object.keys(h.balances).length>0);f&&(u=this.extractFilteredModelKeys(f.balances));let y=await this.accountRepo.getPreferredModel();y===null&&u.length>0&&(y=this.findNewestClaudeKey(u)||"",await this.accountRepo.setPreferredModel(y));let w=y||"";a.sort((h,C)=>{if(h.isActive&&!C.isActive)return-1;if(!h.isActive&&C.isActive)return 1;if(w){let $=this.getModelBalanceValue(h.balances,w);return this.getModelBalanceValue(C.balances,w)-$}return 0});let A=h=>{if(!h)return t.t("webview.unspecified");let $=new Date(h).getTime()-Date.now();if($<=0)return t.t("webview.availableNow");let U=Math.floor($/(1e3*60*60)),N=Math.floor($%(1e3*60*60)/(1e3*60));if(U>=24){let k=Math.floor(U/24),O=U%24;return O===0?t.t("webview.renewsInDaysMins",{days:k,mins:N}):t.t("webview.renewsInDaysHoursMins",{days:k,hours:O,mins:N})}return t.t("webview.renewsInHoursMins",{hours:U,mins:N})},S=a.length>0?a.map(h=>{let C=[],$=[];if(h.balances){let I=[];for(let[E,B]of Object.entries(h.balances)){if(!E)continue;let ce=E.toLowerCase(),le,Je;if(typeof B=="object"&&B!==null&&"value"in B)le=B.value,Je=B.resetTime;else{le=typeof B=="number"?B:Number(B),$.push({key:E,value:le});continue}I.push({key:E,lowerKey:ce,value:le,resetTime:Je})}let se=I.filter(E=>!E.lowerKey.startsWith("chat")&&!E.lowerKey.startsWith("tap")&&!E.lowerKey.startsWith("tab")).filter(E=>!E.lowerKey.includes("gemini-2.5")),X=new Map;for(let E of se){let B=E.lowerKey.replace(/-(?:low|high)$/,"");X.has(B)||X.set(B,{key:B,value:E.value,resetTime:E.resetTime})}let W=new Map;for(let[E,B]of X)E.match(/[-_\s]?lite$/i)||W.set(E,B);for(let[,E]of W)C.push({key:E.key,value:E.value,resetTime:E.resetTime})}C.sort((I,K)=>{let se=I.value<20,X=K.value<20,W=I.resetTime?new Date(I.resetTime).getTime():0,E=K.resetTime?new Date(K.resetTime).getTime():0;return se&&!X?1:!se&&X?-1:se&&X?W&&E&&W!==E?W-E:I.value-K.value:I.value!==K.value?K.value-I.value:W&&E?W-E:0});let U=null;w&&(U=C.find(I=>I.key.toLowerCase()===w.toLowerCase())||null);let N=$.length>0?'<div class="credits-container">'+$.map(I=>`
          <div class="credit-badge">
            <span class="credit-name">${I.key.replace(/_/g," ").toUpperCase()}</span>
            <span class="credit-value">${I.value.toLocaleString()}</span>
          </div>
        `).join("")+"</div>":"",k=C.length>0?C.map(I=>{let K=I.key.endsWith("image"),se=I.key,X=K?'<span class="image-badge-icon" title="Image Model"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M1 2v12h14V2H1zm13 11H2V3h12v10zM5 5.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zM4 11l3-4 2 3 3-5 2 6H4z"/></svg></span>':"",W=A(I.resetTime),E=U&&I.key===U.key,B=E?`<span class="preferred-badge">${t.t("accounts.preferred",{defaultValue:"Preferred"})}</span>`:"",ce="bg-high",le="";return I.value<20?(ce="bg-low",le=` <span class="critical-alert" title="${t.t("webview.veryLowBalance")}"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l7 13H1L8 1zm0 3.2L2.6 13h10.8L8 4.2zM7 11h2v1H7v-1zm0-4h2v3H7V7z"/></svg></span>`):I.value<32?ce="bg-low":I.value<60&&(ce="bg-med"),`
            <div class="model-card ${E?"is-preferred":""}" data-model-key="${I.key}" onclick="selectModel(this, '${h.email}', '${I.key}')" style="cursor: pointer;" title="${t.t("webview.selectThisModel")}">
              <div class="model-header">
                <span class="model-name">${se}${X}${B}</span>
                <span class="model-reset">${W}</span>
              </div>
              <div class="progress-bar-container">
                <div class="progress-bar ${ce}" style="width: ${I.value}%"></div>
              </div>
              <div class="model-percentage ${ce}-text">${I.value}%${le}</div>
            </div>
            `}).join(""):`<div class="empty-models">${t.t("accounts.noAvailableModels")}</div>`,O="",J=`collapse-${h.email.replace(/[@.]/g,"-")}`;U?O=`
         <div class="collapse-header unified-collapse" onclick="toggleModels(this, '${J}')" title="${t.t("webview.showAvailableModels")}">
            <span class="collapse-title">${t.t("accounts.availableModels",{count:C.length})}</span>
            <div class="collapse-header-right">
               <span class="collapse-icon"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M7.976 10.072l4.357-4.357.62.618L8.285 11l-.309.309L7.667 11 3 6.333l.619-.618 4.357 4.357z"/></svg></span>
            </div>
         </div>
         `:O=`
         <div class="collapse-header normal-collapse" onclick="toggleModels(this, '${J}')" title="${t.t("webview.showAvailableModels")}">
            <span class="collapse-title">${t.t("accounts.availableModels",{count:C.length})}</span>
            <span class="collapse-icon"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M7.976 10.072l4.357-4.357.62.618L8.285 11l-.309.309L7.667 11 3 6.333l.619-.618 4.357 4.357z"/></svg></span>
         </div>
         `;let Q=h.status==="token_expired"||c.get(h.email)==="needsLogin",ye=c.get(h.email)==="needsPermissions",be=h.eligibility?.status==="verificationRequired",Ye=h.eligibility?.status==="ineligible"||h.eligibility?.status==="unknown",Nt=h.isActive?`<div class="badge active-badge">${t.t("accounts.active")}</div>`:Q?`<div class="badge expired-badge">${t.t("accounts.expired")}</div>`:ye?`<div class="badge expired-badge">${t.t("accounts.permissionsRequired")}</div>`:be?`<div class="badge expired-badge">${t.t("accounts.verificationRequired")}</div>`:Ye?`<div class="badge expired-badge">${t.t("accounts.ineligible")}</div>`:"",$t=Q?`
        <div class="expired-banner">
          <span class="expired-banner-icon"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l7 13H1L8 1zm0 3.2L2.6 13h10.8L8 4.2zM7 11h2v1H7v-1zm0-4h2v3H7V7z"/></svg></span>
          <span class="expired-banner-text">${t.t("accounts.expiredBanner")}</span>
        </div>
      `:"",Ut=ye?`
        <div class="expired-banner"><span class="expired-banner-text">${t.t("accounts.permissionsBanner")}</span></div>
      `:"",Ft=be?`
        <div class="expired-banner"><span class="expired-banner-text">${t.t("accounts.verificationBanner")}</span></div>
      `:"",zt=Q?$t:`
          ${Ut}
          ${Ft}
          ${N}
          
          <div class="models-section">
            ${O}
            <div class="collapsible-wrapper" id="${J}">
              <div class="collapsible-inner">
                <div class="models-container">
                  ${k}
                </div>
              </div>
            </div>
          </div>
      `,Fe="";return Q||ye?Fe=`
          <button class="btn btn-warning account-action" onclick="handleReAuthenticate(this, '${h.email}')">${t.t(ye?"accounts.completeAuthorization":"accounts.reAuthenticate")}</button>
          <button class="btn btn-danger account-action" onclick="sendMessage('deleteAccount', '${h.email}')">${t.t("accounts.remove")}</button>
        `:Fe=`
          ${be?`<button class="btn btn-warning account-action" onclick="handleAccountAction(this, '${h.email}', 'verifyEligibility')">${t.t("accounts.verifyAccount")}</button>`:""}
          ${be||Ye?`<button class="btn btn-primary account-action" onclick="handleAccountAction(this, '${h.email}', 'checkEligibility')">${t.t("accounts.checkEligibility")}</button>`:h.isActive?"":`<button class="btn btn-primary account-action" onclick="handleSwitchAccount(this, '${h.email}')">${t.t("accounts.activate")}</button>`}
          <button class="btn btn-danger account-action" onclick="sendMessage('deleteAccount', '${h.email}')">${t.t("accounts.remove")}</button>
        `,`
          <div class="account-card ${h.isActive?"active":""} ${Q?"expired":""}" data-email="${h.email}" data-name="${h.displayName}">
          <div class="card-header">
            <img class="avatar ${Q?"avatar-expired":""}" src="${h.avatarUrl||d}" alt="${h.displayName}" />
            <div class="user-info">
              <h4>${h.displayName}</h4>
              <p>${h.email}</p>
            </div>
            ${Nt}
          </div>
          
          ${zt}

          <div class="card-actions">
            ${Fe}
          </div>
        </div>
      `}).join(""):`
      <div class="empty-state">
        <div class="empty-icon"><img src="${l}" width="64" height="64" style="opacity:0.6;"></div>
        <p>${t.t("accounts.noAccountsRegistered")}</p>
        <button class="btn btn-primary main-btn" onclick="sendMessage('addAccount')">${t.t("accounts.addNewAccount")}</button>
      </div>
    `;return`
      <!DOCTYPE html>
      <html lang="${t.getLocale()}" dir="${r?"rtl":"ltr"}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AG Multi Accounts</title>
        <style>
          :root {
            /* \u2500\u2500 VS Code Theme Integration \u2500\u2500 */
            --background-dark: transparent;
            --surface-color: var(--vscode-editor-background, var(--vscode-sideBar-background));
            --surface-light: var(--vscode-list-hoverBackground, rgba(128, 128, 128, 0.1));
            
            --primary-color: var(--vscode-button-background, #007acc);
            --primary-dark: var(--vscode-button-hoverBackground, #0062a3);
            --primary-light: var(--vscode-textLink-foreground, #3794ff);
            --secondary-color: var(--vscode-button-secondaryBackground, #5f6a79);
            
            --text-primary: var(--vscode-foreground, #cccccc);
            --text-secondary: var(--vscode-descriptionForeground, #999999);
            
            --border-color: var(--vscode-widget-border, var(--vscode-panel-border, rgba(128, 128, 128, 0.2)));
            
            --danger-color: var(--vscode-errorForeground, #f14c4c);
            --success-color: var(--vscode-testing-iconPassed, #73c991);
            --warning-color: var(--vscode-editorWarning-foreground, #cca700);
            
            /* Responsive neutral alphas for light/dark mode */
            --glass-bg: rgba(128, 128, 128, 0.05);
            --glass-border: rgba(128, 128, 128, 0.15);
            --shadow-color: var(--vscode-widget-shadow, rgba(0, 0, 0, 0.15));
            --focus-border: var(--vscode-focusBorder, #007acc);
            --hover-bg: var(--vscode-list-hoverBackground, rgba(128, 128, 128, 0.1));
          }

          body {
            padding: 16px;
            background-color: var(--background-dark);
            color: var(--text-primary);
            font-family: var(--vscode-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif);
            margin: 0;
            container-type: inline-size;
          }
          
          .header-actions {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
            padding-bottom: 12px;
            border-bottom: 1px solid var(--border-color);
          }

          .header-actions h2 { 
            margin: 0; 
            font-size: 1.1rem; 
            color: var(--text-primary); 
            font-weight: 600;
          }
          
          .btn-icon {
            background: var(--surface-light);
            border: 1px solid var(--glass-border);
            color: var(--text-primary);
            cursor: pointer;
            padding: 6px 10px;
            border-radius: 6px;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            margin-inline-start: 6px;
          }
          .btn-icon:hover {
            background: var(--primary-color);
            color: var(--vscode-button-foreground, #ffffff);
            border-color: var(--primary-color);
          }

          .account-card {
            background: var(--surface-color);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 16px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            box-shadow: 0 2px 8px var(--shadow-color);
          }

          .account-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 16px var(--shadow-color);
            border-color: var(--focus-border);
          }

          .account-card.active {
            border: 2px solid var(--focus-border);
            box-shadow: 0 0 12px var(--shadow-color);
            background: var(--surface-color);
          }

          .card-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
            min-width: 0;
          }

          .avatar {
            width: 42px;
            height: 42px;
            border-radius: 10px;
            background: var(--primary-color);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1.2rem;
            color: var(--vscode-button-foreground, white);
            box-shadow: 0 4px 10px var(--shadow-color);
            object-fit: cover;
          }

          .user-info { flex: 1; overflow: hidden; min-width: 0; }
          .user-info h4 { 
            margin: 0 0 2px 0; 
            font-size: 0.95rem; 
            white-space: nowrap; 
            overflow: hidden; 
            text-overflow: ellipsis;
            color: var(--text-primary);
          }
          .user-info p { 
            margin: 0; 
            font-size: 0.75rem; 
            color: var(--text-secondary); 
            white-space: nowrap; 
            overflow: hidden; 
            text-overflow: ellipsis;
          }

          .badge {
            font-size: 0.65rem;
            padding: 4px 8px;
            border-radius: 12px;
            font-weight: 600;
          }
          .active-badge {
            background: var(--glass-bg);
            color: var(--success-color);
            border: 1px solid var(--success-color);
          }

          .balances-container {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 16px;
            padding: 10px;
            background: var(--glass-bg);
            border-radius: 8px;
            border: 1px solid var(--glass-border);
          }

          .balance-badge {
            display: flex;
            flex-direction: column;
            background: var(--glass-bg);
            padding: 8px 10px;
            border-radius: 6px;
            flex: 1;
            min-width: 70px;
            text-align: center;
            border: 1px solid var(--glass-border);
          }

          .balance-name { 
            font-size: 0.65rem; 
            color: var(--text-secondary); 
            margin-bottom: 4px; 
            text-transform: uppercase; 
            letter-spacing: 0.5px;
          }
          .balance-value { 
            font-size: 1.05rem; 
            font-weight: bold; 
            color: var(--primary-light); 
          }

          .card-actions {
            display: flex;
            gap: 8px;
            justify-content: flex-end;
          }

          .credits-container {
            display: flex;
            margin-bottom: 16px;
            padding: 10px;
            background: var(--glass-bg);
            border-radius: 8px;
            border: 1px solid var(--glass-border);
          }

          .credit-badge {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;
          }

          .credit-name {
            font-size: 0.8rem;
            color: var(--text-secondary);
            font-weight: bold;
          }

          .credit-value {
            font-size: 1.1rem;
            color: var(--primary-light);
            font-weight: bold;
          }

          .models-section {
            margin-bottom: 16px;
          }

          .collapse-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: var(--surface-light);
            border: 1px solid var(--glass-border);
            border-radius: 8px;
            cursor: pointer;
            user-select: none;
            transition: all 0.2s;
            min-width: 0;
            gap: 6px;
          }
          
          .normal-collapse {
            padding: 12px 16px;
          }
          
          .normal-collapse:hover {
            background: var(--hover-bg);
          }

          .collapse-title {
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--text-primary);
            white-space: nowrap;
            flex-shrink: 0;
          }

          .unified-collapse {
            padding: 8px 12px;
          }
          
          .unified-collapse:hover {
            background: var(--hover-bg);
          }
          
          .collapse-header-right {
            display: flex;
            align-items: center;
            gap: 8px;
            min-width: 0;
            flex-shrink: 1;
            overflow: hidden;
          }

          .pref-badge {
            display: flex;
            align-items: center;
            gap: 6px;
            background: var(--glass-bg);
            padding: 4px 6px;
            border-radius: 6px;
            border: 1px solid var(--glass-border);
            font-size: 0.75rem;
            transition: all 0.2s;
            cursor: pointer;
            min-width: 0;
            flex-shrink: 1;
            overflow: hidden;
          }

          .pref-badge:hover {
            background: var(--hover-bg);
            border-color: var(--focus-border);
          }

          .pref-badge.active-model {
            background: var(--primary-color);
            color: var(--vscode-button-foreground);
            border-color: var(--primary-color);
          }

          .pref-badge-name {
            font-weight: 600;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: inherit;
            min-width: 0;
            flex-shrink: 1;
          }

          .pref-badge-bar {
            width: 40px;
            min-width: 24px;
            height: 4px;
            background: rgba(128,128,128,0.3);
            border-radius: 2px;
            overflow: hidden;
            flex-shrink: 1;
          }

          .pref-badge-val {
            font-weight: bold;
            white-space: nowrap;
            flex-shrink: 0;
            color: inherit;
          }

          .collapse-icon {
            font-size: 0.8rem;
            color: var(--text-secondary);
            transition: transform 0.3s ease;
          }
          
          .collapse-header.expanded .collapse-icon {
            transform: rotate(180deg);
          }

          .collapsible-wrapper {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.3s ease-out;
          }

          .collapsible-wrapper.expanded {
            grid-template-rows: 1fr;
          }

          .collapsible-inner {
            overflow: hidden;
          }

          .models-container {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding-top: 12px;
          }

          .model-card {
            background: var(--glass-bg);
            padding: 12px;
            border-radius: 8px;
            border: 1px solid var(--glass-border);
            display: flex;
            flex-direction: column;
            transition: all 0.2s;
          }

          .model-card.active-model {
            border: 1px solid var(--focus-border);
            background: var(--hover-bg);
            box-shadow: 0 0 8px var(--shadow-color);
          }

          .model-card.is-preferred {
            border-inline-start: 3px solid var(--primary-color);
          }

          .preferred-badge {
            font-size: 0.65rem;
            background: var(--primary-color);
            color: var(--vscode-button-foreground, white);
            padding: 1px 4px;
            border-radius: 3px;
            margin-inline-start: 6px;
            font-weight: 600;
            vertical-align: middle;
            opacity: 0.9;
          }

          .model-card:hover {
            background: var(--surface-light);
            border-color: var(--focus-border);
          }

          .model-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            gap: 6px;
            min-width: 0;
          }

          .model-name {
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--text-primary);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            min-width: 0;
            flex-shrink: 1;
          }

          .model-reset {
            font-size: 0.7rem;
            color: var(--text-secondary);
            white-space: nowrap;
            flex-shrink: 0;
          }

          .progress-bar-container {
            width: 100%;
            height: 6px;
            background: rgba(128,128,128,0.2);
            border-radius: 3px;
            overflow: hidden;
            margin-bottom: 4px;
          }

          .progress-bar {
            height: 100%;
            border-radius: 3px;
            transition: width 0.4s ease;
          }

          .bg-high { background: var(--success-color); }
          .bg-med { background: var(--warning-color); }
          .bg-low { background: var(--danger-color); }
          
          .bg-high-text { color: var(--success-color); }
          .bg-med-text { color: var(--warning-color); }
          .bg-low-text { color: var(--danger-color); }

          .model-percentage {
            font-size: 0.75rem;
            align-self: flex-end;
            font-weight: bold;
          }

          .empty-models {
            font-size: 0.8rem;
            color: var(--text-secondary);
            text-align: center;
            padding: 10px;
          }

          .btn {
            padding: 6px 14px;
            border-radius: 4px;
            font-size: 0.8rem;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.2s;
            border: none;
            color: var(--vscode-button-foreground);
          }

          .btn-primary {
            background: var(--primary-color);
            border: 1px solid var(--primary-dark);
          }
          .btn-primary:hover { 
            background: var(--primary-dark); 
            box-shadow: 0 2px 6px var(--shadow-color);
          }

          .btn-danger {
            background: transparent;
            color: var(--danger-color);
            border: 1px solid var(--danger-color);
          }
          .btn-danger:hover {
            background: var(--danger-color);
            color: var(--vscode-button-foreground, white);
          }

          .btn-warning {
            background: var(--warning-color);
            color: var(--vscode-editor-background, #1e1e1e);
            border: 1px solid var(--warning-color);
            font-weight: 600;
          }
          .btn-warning:hover {
            filter: brightness(1.15);
            box-shadow: 0 2px 8px var(--shadow-color);
          }

          .account-card.expired {
            border: 1px solid var(--warning-color);
            opacity: 0.92;
          }
          .account-card.expired:hover {
            border-color: var(--warning-color);
          }

          .avatar-expired {
            opacity: 0.5;
            filter: grayscale(60%);
          }

          .expired-badge {
            background: var(--glass-bg);
            color: var(--warning-color);
            border: 1px solid var(--warning-color);
            white-space: nowrap;
          }

          .expired-banner {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 14px;
            margin-bottom: 16px;
            background: rgba(204, 167, 0, 0.08);
            border: 1px solid rgba(204, 167, 0, 0.3);
            border-radius: 8px;
            animation: subtlePulse 3s ease-in-out infinite;
          }
          .expired-banner-icon {
            font-size: 1.4rem;
            flex-shrink: 0;
          }
          .expired-banner-text {
            font-size: 0.82rem;
            color: var(--warning-color);
            line-height: 1.4;
          }

          .image-badge-icon, .critical-alert {
            display: inline-flex;
            align-items: center;
            vertical-align: middle;
            margin-inline-start: 4px;
            opacity: 0.8;
          }
          .critical-alert {
            color: var(--danger-color);
            animation: fadeIn 0.5s ease-in-out infinite alternate;
          }

          @keyframes subtlePulse {
            0%, 100% { border-color: rgba(204, 167, 0, 0.3); }
            50% { border-color: rgba(204, 167, 0, 0.6); }
          }

          .empty-state {
            text-align: center;
            padding: 40px 20px;
            color: var(--text-secondary);
            background: var(--surface-color);
            border-radius: 12px;
            border: 1px dashed var(--border-color);
          }
          .empty-icon { font-size: 3rem; margin-bottom: 16px; opacity: 0.7; }
          .main-btn { margin-top: 16px; padding: 10px 24px; font-size: 0.95rem; width: 100%;}

          /* \u2500\u2500 Responsive: Container Queries for narrow sidebar \u2500\u2500 */
          @container (max-width: 280px) {
            body { padding: 10px; }
            .account-card { padding: 12px; }
            .card-header { gap: 8px; }
            .avatar { width: 34px; height: 34px; font-size: 1rem; }
            .user-info h4 { font-size: 0.85rem; }
            .user-info p { font-size: 0.7rem; }
            .collapse-header { padding: 6px 8px; }
            .collapse-title { font-size: 0.78rem; }
            .pref-badge { gap: 4px; padding: 3px 5px; font-size: 0.7rem; }
            .pref-badge-bar { display: none; }
            .model-card { padding: 8px; }
            .model-name { font-size: 0.78rem; }
            .model-reset { font-size: 0.65rem; }
            .model-percentage { font-size: 0.7rem; }
            .btn { padding: 5px 10px; font-size: 0.75rem; }
            .header-actions h2 { font-size: 0.95rem; }
            .btn-icon { padding: 4px 8px; font-size: 0.8rem; }
          }

          @container (max-width: 220px) {
            .pref-badge-name { max-width: 40px; }
            .collapse-title { font-size: 0.72rem; }
            .avatar { width: 28px; height: 28px; font-size: 0.85rem; border-radius: 7px; }
            .card-header { gap: 6px; }
            .badge { font-size: 0.6rem; padding: 3px 6px; }
          }

          /* \u2500\u2500 Search \u2500\u2500 */
          .search-container {
            position: relative;
            margin-bottom: 16px;
          }
          .search-input {
            width: 100%;
            padding: 9px 34px 9px 12px;
            background: var(--surface-color);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            color: var(--text-primary);
            font-size: 0.85rem;
            font-family: inherit;
            outline: none;
            transition: border-color 0.2s;
            box-sizing: border-box;
          }
          [dir="rtl"] .search-input {
            padding: 9px 12px 9px 34px;
          }
          .search-input:focus {
            border-color: var(--focus-border);
          }
          .search-input::placeholder {
            color: var(--text-secondary);
            opacity: 0.6;
          }
          .search-input:disabled {
            opacity: 0.4;
            cursor: not-allowed;
          }
          .search-clear-btn {
            position: absolute;
            top: 50%;
            right: 8px;
            transform: translateY(-50%);
            background: none;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
            font-size: 0.85rem;
            padding: 2px 6px;
            border-radius: 4px;
            transition: all 0.15s;
            line-height: 1;
            display: none;
          }
          [dir="rtl"] .search-clear-btn {
            right: auto;
            left: 8px;
          }
          .search-clear-btn:hover {
            color: var(--text-primary);
            background: var(--surface-light);
          }
          .search-no-results {
            text-align: center;
            padding: 30px 20px;
            color: var(--text-secondary);
            display: none;
          }
          .search-no-results-icon {
            font-size: 2rem;
            margin-bottom: 10px;
            opacity: 0.5;
          }
          .search-no-results p {
            font-size: 0.85rem;
            margin: 0;
          }

          .account-card.search-hidden {
            display: none !important;
          }

          /* \u2500\u2500 Top progress banner for refresh \u2500\u2500 */
          .refresh-progress-banner {
            display: none;
            flex-direction: column;
            gap: 8px;
            padding: 12px 14px;
            margin-bottom: 16px;
            background: var(--glass-bg);
            border: 1px solid var(--focus-border);
            border-radius: 10px;
            animation: fadeIn 0.25s ease;
            position: relative;
          }
          .refresh-progress-banner.visible {
            display: flex;
          }
          .refresh-progress-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            min-width: 0;
          }
          .refresh-progress-stats {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-shrink: 0;
          }
          .refresh-progress-count {
            font-size: 0.72rem;
            color: var(--text-secondary);
            font-weight: 600;
            background: rgba(128, 128, 128, 0.1);
            padding: 2px 8px;
            border-radius: 6px;
            border: 1px solid var(--glass-border);
            white-space: nowrap;
          }
          .refresh-progress-email {
            font-size: 0.82rem;
            color: var(--primary-light);
            font-weight: 500;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            min-width: 0;
            flex-shrink: 1;
          }
          .refresh-progress-email .refresh-label {
            color: var(--text-secondary);
            font-weight: 400;
          }
          .refresh-progress-percent {
            font-size: 0.82rem;
            font-weight: 700;
            color: var(--primary-light);
            flex-shrink: 0;
          }
          .refresh-progress-bar-track {
            width: 100%;
            height: 6px;
            background: rgba(128,128,128,0.2);
            border-radius: 3px;
            overflow: hidden;
          }
          .refresh-progress-bar-fill {
            height: 100%;
            border-radius: 3px;
            background: var(--primary-color);
            transition: width 0.4s ease;
            width: 0%;
          }

          /* Toast notification */
          .refresh-toast {
            display: none;
            padding: 10px 14px;
            margin-bottom: 16px;
            background: rgba(115, 201, 145, 0.12);
            border: 1px solid var(--success-color);
            border-radius: 10px;
            font-size: 0.85rem;
            color: var(--success-color);
            font-weight: 500;
            text-align: center;
            animation: fadeIn 0.25s ease;
          }
          .refresh-toast.visible {
            display: block;
          }
          @keyframes spin { to { transform: rotate(360deg); } }

          /* \u2500\u2500 Cancel / Loading bar in header \u2500\u2500 */
          .btn-cancel-refresh {
            background: var(--danger-color);
            color: var(--vscode-button-foreground, #fff);
            border: none;
            cursor: pointer;
            padding: 5px 10px;
            border-radius: 6px;
            font-size: 0.78rem;
            font-weight: 600;
            display: none;
            align-items: center;
            gap: 4px;
            animation: fadeIn 0.15s ease;
          }
          .btn-cancel-refresh:hover { filter: brightness(1.15); }

          /* \u2500\u2500 Cancel Confirmation Dialog \u2500\u2500 */
          .cancel-confirm-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.45);
            z-index: 1100;
            display: none;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.15s ease;
          }
          .cancel-confirm-box {
            background: var(--vscode-editor-background);
            border: 1px solid var(--vscode-widget-border, var(--border-color));
            border-radius: 10px;
            padding: 20px 24px;
            min-width: 220px;
            max-width: 320px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.3);
            text-align: center;
          }
          .cancel-confirm-box h4 {
            margin: 0 0 8px 0;
            font-size: 0.95rem;
            color: var(--text-primary);
          }
          .cancel-confirm-box p {
            margin: 0 0 16px 0;
            font-size: 0.82rem;
            color: var(--text-secondary);
          }
          .cancel-confirm-actions {
            display: flex;
            gap: 8px;
            justify-content: center;
          }
          .cancel-confirm-actions .btn { min-width: 80px; }

          /* Disabled state for all action buttons during refresh */
          .actions-disabled .btn,
          .actions-disabled .btn-icon,
          .actions-disabled .dropdown-item {
            opacity: 0.4;
            pointer-events: none;
            cursor: not-allowed;
          }
          /* Keep cancel confirmation dialog buttons active during refresh */
          .actions-disabled .cancel-confirm-actions .btn {
            opacity: 1;
            pointer-events: auto;
            cursor: pointer;
          }

          /* Loading overlay for export/import only */
          .loading-overlay {
            position: fixed;
            inset: 0;
            background: var(--vscode-editor-background);
            opacity: 0.9;
            z-index: 1000;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
            backdrop-filter: blur(4px);
          }
          .loading-spinner {
            width: 36px; height: 36px;
            border: 3px solid var(--glass-border);
            border-top-color: var(--primary-color);
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          .loading-text {
            color: var(--text-secondary);
            font-size: 0.85rem;
          }

          /* \u2500\u2500 Dropdown Menu \u2500\u2500 */
          .menu-wrapper { position: relative; }
          .dropdown-menu {
            display: none;
            position: absolute;
            top: calc(100% + 4px);
            right: 0;
            min-width: 170px;
            background: var(--vscode-dropdown-background, var(--surface-color));
            border: 1px solid var(--vscode-dropdown-border, var(--border-color));
            border-radius: 6px;
            box-shadow: 0 4px 16px var(--shadow-color);
            z-index: 100;
            overflow: hidden;
            animation: fadeIn 0.15s ease;
          }
          .dropdown-menu.show { display: block; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
          .dropdown-item {
            display: flex;
            align-items: center;
            gap: 8px;
            width: 100%;
            padding: 10px 14px;
            background: none;
            border: none;
            color: var(--vscode-dropdown-foreground, var(--text-primary));
            font-size: 0.82rem;
            cursor: pointer;
            text-align: start;
            transition: background 0.15s;
          }
          .dropdown-item:hover { background: var(--vscode-list-hoverBackground, var(--surface-light)); }
          .dropdown-item:disabled {
            opacity: 0.4;
            cursor: not-allowed;
          }
          .dropdown-item:disabled:hover { background: none; }
          .dropdown-icon { font-size: 1rem; }
        </style>
      </head>
      <body>
        <!-- Loading Overlay -->
        <div id="loadingOverlay" class="loading-overlay" style="display:none;">
          <div class="loading-spinner"></div>
          <div class="loading-text" id="loadingText">${t.t("common.loading")}</div>
        </div>

        <div class="header-actions">
          <h2>${t.t("accounts.title")}</h2>
          <div style="display:flex;align-items:center;gap:4px;">
            <button id="cancelRefreshBtn" class="btn-cancel-refresh" onclick="showCancelConfirm()" title="${t.t("accounts.cancelRefresh")}"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" style="margin-inline-end:4px;"><path d="M1.414 0L0 1.414l6.586 6.586L0 14.586 1.414 16l6.586-6.586L14.586 16 16 14.586l-6.586-6.586L16 1.414 14.586 0 8 6.586 1.414 0z"/></svg> ${t.t("accounts.cancelRefresh")}</button>
            <button id="refreshBtn" class="btn-icon" onclick="handleRefresh()" title="${t.t("commands.refreshBalances.title")}"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M13.6 2.318A7.447 7.447 0 008 0C3.589 0 0 3.589 0 8s3.589 8 8 8a7.447 7.447 0 005.6-2.318l-.707-.707A6.452 6.452 0 018 15c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.772 0 3.391.662 4.629 1.753l-1.343 1.344L16 5V0l-1.693 1.611-.707.707z"/></svg></button>
            <button id="addBtn" class="btn-icon" onclick="sendMessage('addAccount')" title="${t.t("commands.addAccount.title")}"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M14 7H9V2H7v5H2v2h5v5h2V9h5V7z"/></svg></button>
            <div class="menu-wrapper">
              <button class="btn-icon" onclick="toggleMenu(event)" title="${t.t("accounts.more")}" id="menuBtn"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg></button>
              <div class="dropdown-menu" id="dropdownMenu">
                <button class="dropdown-item" onclick="handleMenuAction('export')" ${a.length===0?"disabled":""}>
                  <span class="dropdown-icon"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8.5 2.5l3.5 3.5-1.5 1.5L8.5 5.5v7h-1v-7L5.5 7.5 4 6l4-3.5zM14 14v1H2v-1h12z"/></svg></span> ${t.t("accounts.exportAccounts")}
                </button>
                <button class="dropdown-item" onclick="handleMenuAction('import')">
                  <span class="dropdown-icon"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8.5 10.5l3.5-3.5-1.5-1.5L8.5 7.5v-7h-1v7L5.5 5.5 4 7l4 3.5zM14 14v1H2v-1h12z"/></svg></span> ${t.t("accounts.importAccounts")}
                </button>
                <div style="border-top: 1px solid var(--vscode-menu-separatorBackground); margin: 4px 0;"></div>
                <button class="dropdown-item" onclick="handleMenuAction('settings')">
                  <span class="dropdown-icon"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M15.5 8l-1.5 1.5v1l1 1.5-1.5 1.5-1.5-1h-1L9.5 14h-3l-1.5-1.5h-1l-1.5 1-1.5-1.5 1-1.5v-1L.5 8l1.5-1.5v-1l-1-1.5 1.5-1.5 1.5 1h1L6.5 2h3l1.5 1.5h1l1.5-1 1.5 1.5-1 1.5v1L15.5 8zM8 11c1.65 0 3-1.35 3-3s-1.35-3-3-3-3 1.35-3 3 1.35 3 3 3z"/></svg></span> ${t.t("accounts.settings")}
                </button>
              </div>
            </div>
          </div>
        </div>

        ${a.length>0?`
        <div class="search-container" id="searchContainer">
          <input type="text" id="searchInput" class="search-input" placeholder="${t.t("accounts.searchPlaceholder")}" autocomplete="off" />
          <button class="search-clear-btn" id="searchClearBtn" onclick="clearSearch()">\xD7</button>
        </div>`:""}

        <div id="accounts-list">
          <!-- Refresh Progress Banner -->
          <div id="refreshProgressBanner" class="refresh-progress-banner">
            <div class="refresh-progress-info">
              <span class="refresh-progress-email" id="refreshProgressEmail"></span>
              <div class="refresh-progress-stats">
                <span class="refresh-progress-count" id="refreshProgressCount">0/0</span>
                <span class="refresh-progress-percent" id="refreshProgressPercent">0%</span>
              </div>
            </div>
            <div class="refresh-progress-bar-track">
              <div class="refresh-progress-bar-fill" id="refreshProgressBar"></div>
            </div>
          </div>
          <!-- Refresh Toast -->
          <div id="refreshToast" class="refresh-toast"></div>
          ${S}
          <!-- Search No Results -->
          <div id="searchNoResults" class="search-no-results">
            <div class="search-no-results-icon"><svg width="32" height="32" viewBox="0 0 16 16" fill="currentColor"><path d="M11.854 10.39l4.146 4.147-.707.707-4.147-4.146a6.5 6.5 0 1 1 .708-.708zM6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z"/></svg></div>
            <p>${t.t("accounts.noSearchResults")}</p>
          </div>
        </div>

        <!-- Cancel Confirmation Dialog -->
        <div id="cancelConfirmOverlay" class="cancel-confirm-overlay">
          <div class="cancel-confirm-box">
            <h4>${t.t("accounts.confirmCancelTitle")}</h4>
            <p>${t.t("accounts.confirmCancelMessage")}</p>
            <div class="cancel-confirm-actions">
              <button class="btn btn-danger" onclick="confirmCancel()">${t.t("accounts.confirmCancelYes")}</button>
              <button class="btn btn-primary" onclick="dismissCancelConfirm()">${t.t("accounts.confirmCancelNo")}</button>
            </div>
          </div>
        </div>

        <!-- Settings Modal -->
        <div id="settingsModal" class="modal-overlay" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000; align-items:center; justify-content:center;">
          <div class="modal-content" style="background:var(--vscode-editor-background); border:1px solid var(--vscode-widget-border); border-radius:8px; width:90%; max-width:400px; padding:20px; box-shadow:0 4px 12px rgba(0,0,0,0.2); max-height:90vh; overflow-y:auto;">
            <h3 style="margin-top:0; margin-bottom:16px;">${t.t("accounts.settings")}</h3>
            
            <div style="margin-bottom: 16px;">
              <label for="languageSelect" style="display:block; margin-bottom:8px; font-weight:bold;">${t.t("webview.language")}</label>
              <select id="languageSelect" style="width:100%; padding:8px; background:var(--vscode-dropdown-background); color:var(--vscode-dropdown-foreground); border:1px solid var(--vscode-dropdown-border); border-radius:4px;">
                <option value="auto" ${i==="auto"?"selected":""}>${t.t("webview.languageAuto")}</option>
                <option value="en" ${i==="en"?"selected":""}>English</option>
                <option value="zh-CN" ${i==="zh-CN"?"selected":""}>\u7B80\u4F53\u4E2D\u6587</option>
              </select>
            </div>

            <div style="margin-bottom: 16px;">
              <label for="preferredModelSelect" style="display:block; margin-bottom:8px; font-weight:bold;">${t.t("webview.preferredModelSort")}</label>
              <select id="preferredModelSelect" style="width:100%; padding:8px; background:var(--vscode-dropdown-background); color:var(--vscode-dropdown-foreground); border:1px solid var(--vscode-dropdown-border); border-radius:4px;">
                <option value="">${t.t("webview.noSelectionDefault")}</option>
                <!-- Options populated by JS -->
              </select>
              <p style="font-size:0.85em; opacity:0.7; margin-top:8px;" id="settingsHelpText">
                ${t.t("webview.sortExplanation")}
              </p>
            </div>

            <div style="border-top: 1px solid var(--border-color); padding-top: 16px; margin-bottom: 16px;">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
                <label for="autoRefreshToggle" style="font-weight:bold; cursor:pointer;">${t.t("webview.autoRefreshLabel")}</label>
                <label style="position:relative; display:inline-block; width:40px; height:22px; cursor:pointer;">
                  <input type="checkbox" id="autoRefreshToggle" ${n?"checked":""} onchange="onAutoRefreshToggle()" style="opacity:0; width:0; height:0;">
                  <span id="autoRefreshTrack" style="position:absolute; inset:0; background:${n?"#4caf50":"var(--glass-border)"}; border-radius:11px; transition:background 0.3s, box-shadow 0.3s; ${n?"box-shadow:0 0 6px rgba(76,175,80,0.4);":""}"></span>
                  <span id="autoRefreshSlider" style="position:absolute; top:2px; ${r?"right":"left"}:2px; width:18px; height:18px; background:var(--text-primary); border-radius:50%; transition:0.3s; ${n?r?"right:20px":"left:20px":""}"></span>
                </label>
              </div>
              <p style="font-size:0.82em; opacity:0.65; margin:0 0 12px 0;">${t.t("webview.autoRefreshDescription")}</p>

              <div id="refreshIntervalGroup" style="${n?"":"opacity:0.4; pointer-events:none;"}">
                <label for="refreshIntervalSelect" style="display:block; margin-bottom:6px; font-weight:bold; font-size:0.9em;">${t.t("webview.refreshIntervalLabel")}</label>
                <select id="refreshIntervalSelect" style="width:100%; padding:8px; background:var(--vscode-dropdown-background); color:var(--vscode-dropdown-foreground); border:1px solid var(--vscode-dropdown-border); border-radius:4px;">
                  <option value="0" ${o===0?"selected":""}>${t.t("webview.intervalImmediate")}</option>
                  <option value="5" ${o===5?"selected":""}>${t.t("webview.interval5Min")}</option>
                  <option value="15" ${o===15?"selected":""}>${t.t("webview.interval15Min")}</option>
                  <option value="30" ${o===30?"selected":""}>${t.t("webview.interval30Min")}</option>
                  <option value="60" ${o===60?"selected":""}>${t.t("webview.interval1Hour")}</option>
                  <option value="1440" ${o===1440?"selected":""}>${t.t("webview.interval1Day")}</option>
                </select>
                <p style="font-size:0.82em; opacity:0.65; margin:6px 0 0 0;">${t.t("webview.refreshIntervalDescription")}</p>
              </div>
            </div>

            <!-- Immediate Mode Confirmation Dialog -->
            <div id="immediateConfirmOverlay" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:2000; align-items:center; justify-content:center;">
              <div style="background:var(--vscode-editor-background); border:1px solid var(--vscode-widget-border); border-radius:10px; width:85%; max-width:360px; padding:20px; box-shadow:0 8px 24px rgba(0,0,0,0.3); text-align:center;">
                <h4 style="margin:0 0 12px 0; color:var(--warning-color); font-size:1em;">${t.t("webview.immediateConfirmTitle")}</h4>
                <p style="font-size:0.85em; opacity:0.8; line-height:1.5; margin:0 0 16px 0;">${t.t("webview.immediateConfirmMessage")}</p>
                <div style="display:flex; justify-content:center; gap:10px;">
                  <button class="btn" style="background:var(--vscode-button-secondaryBackground); color:var(--vscode-button-secondaryForeground);" onclick="cancelImmediateMode()">${t.t("webview.immediateConfirmCancel")}</button>
                  <button class="btn" style="background:var(--warning-color); color:#000; font-weight:600;" onclick="confirmImmediateMode()">${t.t("webview.immediateConfirmYes")}</button>
                </div>
              </div>
            </div>

            <div style="display:flex; justify-content:flex-end; gap:8px;">
              <button class="btn" style="background:var(--vscode-button-secondaryBackground); color:var(--vscode-button-secondaryForeground);" onclick="closeSettings()">${t.t("common.cancel")}</button>
              <button class="btn btn-primary" onclick="saveSettings()">${t.t("common.save")}</button>
            </div>
          </div>
        </div>

        <script>
          const availableModelKeys = ${JSON.stringify(u)};
          const currentPreferredModel = ${JSON.stringify(w)};
          const hasAccounts = ${a.length>0};
          const currentAutoRefresh = ${n};
          const currentRefreshInterval = ${o};
          const isRtlDir = ${r};
          const savedSearchQuery = ${JSON.stringify(this._searchQuery)};
          
          const vscode = acquireVsCodeApi();

          function toggleModels(headerElement, wrapperId) {
            const wrapper = document.getElementById(wrapperId);
            if (wrapper) {
              const isExpanded = wrapper.classList.toggle('expanded');
              headerElement.classList.toggle('expanded');

              // Persist expanded state
              const st = vscode.getState() || { activeModels: {}, expandedStates: {} };
              if (!st.expandedStates) st.expandedStates = {};
              st.expandedStates[wrapperId] = isExpanded;
              vscode.setState(st);
            }
          }

          let accountActionPending = false;
          function handleAccountAction(btn, email, command) {
            if (accountActionPending || btn.disabled) return;
            accountActionPending = true;
            document.querySelectorAll('.account-action').forEach(button => button.disabled = true);
            const originalText = btn.innerText;
            btn.innerText = command === 'reAuthenticate' ? '${t.t("webview.authorizing")}' : '${t.t("webview.checkingLogin")}';
            btn.style.opacity = '0.7';
            btn.style.cursor = 'not-allowed';
            btn.dataset.originalText = originalText;
            
            sendMessage(command, email);
          }
          function handleSwitchAccount(btn, email) {
            handleAccountAction(btn, email, 'switchAccount');
          }
          function handleReAuthenticate(btn, email) {
            handleAccountAction(btn, email, 'reAuthenticate');
          }

          // \u2500\u2500 Refresh button \u2500\u2500
          let isRefreshing = false;
          function handleRefresh() {
            if (isRefreshing) return;
            const searchInput = document.getElementById('searchInput');
            const query = searchInput ? searchInput.value.trim() : '';
            if (query) {
              // Flush any pending debounce and apply filter immediately
              if (searchDebounceTimer) {
                clearTimeout(searchDebounceTimer);
                searchDebounceTimer = null;
              }
              applySearchFilter(query);
              // Now collect visible (filtered) account emails
              const visibleCards = document.querySelectorAll('.account-card:not(.search-hidden)');
              if (visibleCards.length === 0) return; // No results, do nothing
              const filteredEmails = Array.from(visibleCards).map(c => c.dataset.email);
              vscode.postMessage({ command: 'refreshAccounts', filteredEmails });
            } else {
              sendMessage('refreshAccounts');
            }
          }

          // \u2500\u2500 Search \u2500\u2500
          let searchDebounceTimer = null;

          function applySearchFilter(query) {
            const cards = document.querySelectorAll('.account-card');
            const noResults = document.getElementById('searchNoResults');
            const clearBtn = document.getElementById('searchClearBtn');
            const q = query.toLowerCase().trim();

            if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';

            if (!q) {
              // Show all cards, hide no-results
              cards.forEach(c => c.classList.remove('search-hidden'));
              if (noResults) noResults.style.display = 'none';
              return;
            }

            let visibleCount = 0;
            cards.forEach(card => {
              const email = (card.dataset.email || '').toLowerCase();
              const name = (card.dataset.name || '').toLowerCase();
              if (email.includes(q) || name.includes(q)) {
                card.classList.remove('search-hidden');
                visibleCount++;
              } else {
                card.classList.add('search-hidden');
              }
            });

            if (noResults) noResults.style.display = visibleCount === 0 ? 'block' : 'none';
          }

          function onSearchInput(e) {
            const query = e.target.value;
            // Notify provider to preserve query across re-renders
            vscode.postMessage({ command: 'searchChanged', query });
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(() => {
              applySearchFilter(query);
            }, 300);
          }

          function clearSearch() {
            const input = document.getElementById('searchInput');
            if (input) { input.value = ''; input.focus(); }
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            applySearchFilter('');
            vscode.postMessage({ command: 'searchChanged', query: '' });
          }

          function setSearchDisabled(disabled) {
            const input = document.getElementById('searchInput');
            const clearBtn = document.getElementById('searchClearBtn');
            if (input) input.disabled = disabled;
            if (clearBtn && disabled) clearBtn.style.display = 'none';
          }

          // Attach search listener and restore state
          (function initSearch() {
            const input = document.getElementById('searchInput');
            if (input) {
              input.addEventListener('input', onSearchInput);
              
              // Track focus state to restore it after re-renders
              input.addEventListener('focus', () => {
                const st = vscode.getState() || {};
                vscode.setState({ ...st, searchFocused: true });
              });
              input.addEventListener('blur', () => {
                const st = vscode.getState() || {};
                vscode.setState({ ...st, searchFocused: false });
              });

              // Restore search query from provider state
              if (savedSearchQuery) {
                input.value = savedSearchQuery;
                applySearchFilter(savedSearchQuery);
              }

              // Restore focus if it was focused before re-render
              const currentState = vscode.getState() || {};
              if (currentState.searchFocused && !input.disabled) {
                input.focus();
              }
            }
          })();

          // \u2500\u2500 Cancel confirmation \u2500\u2500
          function showCancelConfirm() {
            document.getElementById('cancelConfirmOverlay').style.display = 'flex';
          }
          function dismissCancelConfirm() {
            document.getElementById('cancelConfirmOverlay').style.display = 'none';
          }
          function confirmCancel() {
            // Transform dialog to "cancelling" state with loading spinner
            const box = document.querySelector('.cancel-confirm-box');
            if (box) {
              box.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:8px 0;">' +
                '<div style="width:22px;height:22px;border:2px solid var(--glass-border);border-top-color:var(--primary-color);border-radius:50%;animation:spin 0.7s linear infinite;"></div>' +
                '<span style="font-size:0.85rem;color:var(--text-secondary);">${t.t("accounts.cancellingRefresh")}</span>' +
                '</div>';
            }
            sendMessage('cancelRefresh');
          }

          let state = vscode.getState() || { activeModels: {}, expandedStates: {} };
          
          function applyActiveModels() {
             document.querySelectorAll('.account-card').forEach(card => {
                const email = card.dataset?.email || card.querySelector('.user-info p').innerText.trim();
                const activeModelKey = state.activeModels[email];
                const container = card.querySelector('.models-container');
                const wrapperId = "collapse-" + email.replace(/[@.]/g, "-");
                const wrapper = document.getElementById(wrapperId);
                const header = card.querySelector('.collapse-header');

                // Restore expanded state
                if (wrapper && header && state.expandedStates && state.expandedStates[wrapperId]) {
                   wrapper.classList.add('expanded');
                   header.classList.add('expanded');
                }

                if (activeModelKey && container) {
                   if (!container.originalOrder) {
                      container.originalOrder = Array.from(container.children);
                   }
                   
                   // Restore original sorted order first
                   container.innerHTML = '';
                   container.originalOrder.forEach(el => {
                      el.classList.remove('active-model');
                      container.appendChild(el);
                   });
                   
                   // Also remove active-model from preferred header if it exists
                   const preferredHeader = card.querySelector('.preferred-model-card');
                   if (preferredHeader) {
                      preferredHeader.classList.remove('active-model');
                   }
                   
                   // Find the active model inside the container and move it to top
                   const targetModel = container.querySelector('.model-card[data-model-key="' + activeModelKey + '"]');
                   if (targetModel) {
                      container.prepend(targetModel);
                      targetModel.classList.add('active-model');
                   } else if (preferredHeader && preferredHeader.dataset.modelKey === activeModelKey) {
                      // If the active model is the preferred model (which is in the header now)
                      preferredHeader.classList.add('active-model');
                   }
                }
             });
          }

          // Run immediately on load
          document.querySelectorAll('.models-container').forEach(container => {
             container.originalOrder = Array.from(container.children);
          });
          applyActiveModels();

          let pendingModelKey = null;

          function selectModel(element, email, modelKey) {
             if (pendingModelKey) return;
             pendingModelKey = modelKey;
             
             element.style.opacity = '0.5';
             element.style.pointerEvents = 'none';
             
             sendMessage('switchModel', email, modelKey);
             
             // Fallback timeout in case of no response
             setTimeout(() => {
                if (pendingModelKey === modelKey) {
                   pendingModelKey = null;
                   element.style.opacity = '1';
                   element.style.pointerEvents = 'auto';
                }
             }, 3000);
          }

          window.addEventListener('message', event => {
             const message = event.data;
             if (message.command === 'modelSwitched') {
                const email = message.email;
                const modelKey = message.modelKey;
                pendingModelKey = null;
                
                state.activeModels[email] = modelKey;
                vscode.setState(state);
                applyActiveModels();
                
                document.querySelectorAll('.model-card').forEach(c => {
                   c.style.opacity = '1';
                   c.style.pointerEvents = 'auto';
                });
             } else if (message.command === 'accountActionFinished') {
                accountActionPending = false;
                document.querySelectorAll('.account-action').forEach(btn => {
                  btn.disabled = false;
                  if (btn.dataset.originalText) {btn.innerText = btn.dataset.originalText; delete btn.dataset.originalText;}
                  btn.style.opacity = '';
                  btn.style.cursor = '';
                });
              }
           });

          // \u2500\u2500 Dropdown Menu \u2500\u2500
          function toggleMenu(e) {
            e.stopPropagation();
            const menu = document.getElementById('dropdownMenu');
            menu.classList.toggle('show');
          }
          document.addEventListener('click', () => {
            const m = document.getElementById('dropdownMenu');
            if (m) m.classList.remove('show');
          });

          function handleMenuAction(action) {
            const m = document.getElementById('dropdownMenu');
            if (m) m.classList.remove('show');
            if (action === 'export') {
              sendMessage('exportAccounts');
            } else if (action === 'import') {
              sendMessage('importAccounts');
            } else if (action === 'settings') {
              openSettings();
            }
          }

          // \u2500\u2500 Settings Modal \u2500\u2500
          let _previousIntervalValue = String(currentRefreshInterval);

          function onAutoRefreshToggle() {
            const toggle = document.getElementById('autoRefreshToggle');
            const intervalGroup = document.getElementById('refreshIntervalGroup');
            const slider = document.getElementById('autoRefreshSlider');
            const track = document.getElementById('autoRefreshTrack');
            if (toggle.checked) {
              intervalGroup.style.opacity = '1';
              intervalGroup.style.pointerEvents = 'auto';
              slider.style[isRtlDir ? 'right' : 'left'] = '20px';
              track.style.background = '#4caf50';
              track.style.boxShadow = '0 0 6px rgba(76,175,80,0.4)';
            } else {
              intervalGroup.style.opacity = '0.4';
              intervalGroup.style.pointerEvents = 'none';
              slider.style[isRtlDir ? 'right' : 'left'] = '2px';
              track.style.background = 'var(--glass-border)';
              track.style.boxShadow = 'none';
            }
          }

          function onIntervalChange() {
            const select = document.getElementById('refreshIntervalSelect');
            if (select.value === '0') {
              // Show confirmation dialog for immediate mode
              document.getElementById('immediateConfirmOverlay').style.display = 'flex';
            } else {
              _previousIntervalValue = select.value;
            }
          }

          function confirmImmediateMode() {
            document.getElementById('immediateConfirmOverlay').style.display = 'none';
            _previousIntervalValue = '0';
          }

          function cancelImmediateMode() {
            document.getElementById('immediateConfirmOverlay').style.display = 'none';
            const select = document.getElementById('refreshIntervalSelect');
            select.value = _previousIntervalValue;
          }

          // Attach change listener to interval dropdown after settings open
          function attachIntervalListener() {
            const select = document.getElementById('refreshIntervalSelect');
            if (select && !select._listenerAttached) {
              select.addEventListener('change', onIntervalChange);
              select._listenerAttached = true;
            }
          }

          function openSettings() {
            const modal = document.getElementById('settingsModal');
            const select = document.getElementById('preferredModelSelect');
            const helpText = document.getElementById('settingsHelpText');
            
            // Populate preferred model options
            select.innerHTML = '<option value="">${t.t("webview.noSelectionDefault")}</option>';
            
            if (!hasAccounts || availableModelKeys.length === 0) {
              select.disabled = true;
              helpText.innerText = "${t.t("webview.loginRequired")}";
              helpText.style.color = "var(--vscode-errorForeground)";
            } else {
              select.disabled = false;
              helpText.innerText = "${t.t("webview.sortExplanation")}";
              helpText.style.color = "";
              
              availableModelKeys.forEach(key => {
                const option = document.createElement('option');
                option.value = key;
                option.innerText = key;
                if (key === currentPreferredModel) {
                  option.selected = true;
                }
                select.appendChild(option);
              });
            }
            
            // Reset interval dropdown to current value
            const intervalSelect = document.getElementById('refreshIntervalSelect');
            if (intervalSelect) {
              intervalSelect.value = String(currentRefreshInterval);
              _previousIntervalValue = String(currentRefreshInterval);
            }

            modal.style.display = 'flex';
            attachIntervalListener();
          }

          function closeSettings() {
            document.getElementById('settingsModal').style.display = 'none';
            // Also close the immediate confirm overlay if open
            document.getElementById('immediateConfirmOverlay').style.display = 'none';
          }

          function saveSettings() {
            const select = document.getElementById('preferredModelSelect');
            const selectedModel = select.value;
            const langSelect = document.getElementById('languageSelect');
            const selectedLang = langSelect ? langSelect.value : 'auto';
            const autoRefreshToggle = document.getElementById('autoRefreshToggle');
            const autoRefreshEnabled = autoRefreshToggle ? autoRefreshToggle.checked : true;
            const intervalSelect = document.getElementById('refreshIntervalSelect');
            const refreshInterval = intervalSelect ? parseInt(intervalSelect.value) : 15;
            
            vscode.postMessage({
              command: 'saveSettings',
              language: selectedLang,
              preferredModel: selectedModel,
              autoRefreshEnabled: autoRefreshEnabled,
              refreshIntervalMinutes: refreshInterval
            });
            closeSettings();
            // Show loading overlay briefly since the webview will be re-rendered
            vscode.postMessage({ command: 'showLoading' });
          }
          
          // Modify sendMessage to handle additional payload if needed
          function sendMessage(command, email = null, modelKey = null) {
            vscode.postMessage({ command, email, modelKey });
          }

          // \u2500\u2500 Progressive refresh messages \u2500\u2500
          function setActionsDisabled(disabled) {
            const body = document.body;
            if (disabled) {
              body.classList.add('actions-disabled');
            } else {
              body.classList.remove('actions-disabled');
            }
            // Toggle cancel button visibility
            const cancelBtn = document.getElementById('cancelRefreshBtn');
            if (cancelBtn) cancelBtn.style.display = disabled ? 'inline-flex' : 'none';
            // Toggle refresh button visibility (hide when refreshing)
            const refreshBtn = document.getElementById('refreshBtn');
            if (refreshBtn) refreshBtn.style.display = disabled ? 'none' : 'inline-flex';
          }

          // \u2500\u2500 Progress Banner Management \u2500\u2500
          let refreshToastTimeout = null;

          function showProgressBanner(totalAccounts = 0) {
            // Clear any existing toast
            const toast = document.getElementById('refreshToast');
            if (toast) { toast.classList.remove('visible'); }
            if (refreshToastTimeout) { clearTimeout(refreshToastTimeout); refreshToastTimeout = null; }
            
            // Initialize count display
            const countEl = document.getElementById('refreshProgressCount');
            if (countEl) countEl.textContent = '0 / ' + totalAccounts;
            
            const banner = document.getElementById('refreshProgressBanner');
            if (banner) banner.classList.add('visible');
          }

          function updateProgressBanner(email, currentIndex, totalAccounts) {
            const emailEl = document.getElementById('refreshProgressEmail');
            const percentEl = document.getElementById('refreshProgressPercent');
            const countEl = document.getElementById('refreshProgressCount');
            const barEl = document.getElementById('refreshProgressBar');
            
            const percent = totalAccounts > 0 ? Math.round((currentIndex / totalAccounts) * 100) : 0;
            
            if (emailEl) emailEl.innerHTML = '<span class="refresh-label">${t.t("accounts.refreshingAccount")}: </span>' + email;
            if (percentEl) percentEl.textContent = percent + '%';
            if (countEl) countEl.textContent = currentIndex + ' / ' + totalAccounts;
            if (barEl) barEl.style.width = percent + '%';
          }

          function hideProgressBanner(wasCancelled) {
            const banner = document.getElementById('refreshProgressBanner');
            if (banner) banner.classList.remove('visible');

            // Show success toast only if not cancelled
            if (!wasCancelled) {
              const toast = document.getElementById('refreshToast');
              if (toast) {
                toast.textContent = '${t.t("accounts.refreshSuccess")}';
                toast.classList.add('visible');
                refreshToastTimeout = setTimeout(() => {
                  toast.classList.remove('visible');
                  refreshToastTimeout = null;
                }, 4000);
              }
            }
          }

          window.addEventListener('message', event => {
            const msg = event.data;

            if (msg.command === 'refreshStarted') {
              isRefreshing = true;
              setActionsDisabled(true);
              setSearchDisabled(true);
              showProgressBanner(msg.totalAccounts);

            } else if (msg.command === 'accountRefreshStart') {
              updateProgressBanner(msg.email, msg.currentIndex, msg.totalAccounts);

            } else if (msg.command === 'accountRefreshDone') {
              // No per-card UI updates needed; progress banner is updated on accountRefreshStart

            } else if (msg.command === 'refreshFinished') {
              isRefreshing = false;
              setActionsDisabled(false);
              setSearchDisabled(false);
              // Dismiss cancel dialog if still open (refresh finished naturally)
              dismissCancelConfirm();
              hideProgressBanner(!!msg.wasCancelled);

            } else if (msg.command === 'showLoading') {
              const overlay = document.getElementById('loadingOverlay');
              const text = document.getElementById('loadingText');
              if (overlay) overlay.style.display = 'flex';
              if (text && msg.text) text.innerText = msg.text;

            } else if (msg.command === 'hideLoading') {
              const overlay = document.getElementById('loadingOverlay');
              if (overlay) overlay.style.display = 'none';
            }
          });
        </script>
      </body>
      </html>
    `}extractFilteredModelKeys(e){if(!e)return[];let t=[];for(let[a,c]of Object.entries(e)){if(!a)continue;let l=a.toLowerCase(),d,g;if(typeof c=="object"&&c!==null&&"value"in c)d=c.value,g=c.resetTime;else continue;t.push({key:a,lowerKey:l,value:d,resetTime:g})}let i=t.filter(a=>!a.lowerKey.startsWith("chat")&&!a.lowerKey.startsWith("tap")&&!a.lowerKey.startsWith("tab")).filter(a=>!a.lowerKey.includes("gemini-2.5")),n=new Map;for(let a of i){let c=a.lowerKey.replace(/-(?:low|high)$/,"");n.has(c)||n.set(c,{key:c,value:a.value,resetTime:a.resetTime})}let o=new Map;for(let[a,c]of n)a.match(/[-_\s]?lite$/i)||o.set(a,c);return Array.from(o.values()).map(a=>a.key)}findNewestClaudeKey(e){let t=e.filter(r=>r.toLowerCase().includes("claude"));if(t.length!==0)return t.sort((r,i)=>{let n=r.match(/\d+(?:-\d+)*/),o=i.match(/\d+(?:-\d+)*/);return!n&&!o?r.localeCompare(i):n?o?o[0].localeCompare(n[0]):-1:1})[0]}getModelBalanceValue(e,t){if(!e)return-1;let r=t.toLowerCase();for(let[n,o]of Object.entries(e)){if(!n)continue;let a=n.toLowerCase();if(a===r||a.replace(/-(?:low|high)$/,"")===r)return typeof o=="object"&&o!==null&&"value"in o?o.value:-1}let i=r.match(/^claude-(.+)-all$/);if(i){let n=i[1];for(let[o,a]of Object.entries(e)){if(!o||!o.toLowerCase().includes("claude"))continue;let l=o.toLowerCase().match(/claude-(?:[a-z]+-)?(\d+(?:-\d+)*)(?:-[a-z]+)*/i);if(l&&l[1]===n)return typeof a=="object"&&a!==null&&"value"in a?a.value:-1}}return-1}};function hr(s){let e=p.getInstance();e.info(`AG Multi ${s.extension.packageJSON.version} is activating...`);let t=G.getInstance();t.initialize(s);let r=m.getInstance(),i=()=>{let o=t.getLanguage();o==="auto"&&(_.env.language.toLowerCase().startsWith("zh")?o="zh-CN":o="en"),r.setLocale(o),e.info(`Language set to: ${o} (configured: ${t.getLanguage()})`)};i();let n=mr(s,r);s.subscriptions.push(...n),s.subscriptions.push(_.workspace.onDidChangeConfiguration(o=>{o.affectsConfiguration("agMulti.language")&&i()})),e.info("AG Multi activated successfully.")}function fr(){p.getInstance().info("AG Multi deactivated.")}function mr(s,e){let t=new Ie,r=new Pe,i=new Ce(s),n=new De(s),o=new $e(t,r,i,n),a=[],c=new Ue(i,o);a.push(c);let l=new we(s.extensionUri,i,o);return a.push(_.window.registerWebviewViewProvider(we.viewType,l)),a.push(o.onAccountsChanged(()=>{c.update()})),o.verifyAccountSwitchOnStartup(),a.push(_.commands.registerCommand("ag-multi.checkAuthorizations",async()=>{await o.checkSavedAuthorizations(!0);let d=await i.getAllAccounts(),g=await Promise.all(d.map(async u=>({email:u.email,status:await o.getAccountAuthorizationStatus(u.email),hasSavedLogin:!!await i.getTokens(u.email)})));return p.getInstance().info(`Saved authorizations: ${JSON.stringify(g)}`),g})),a.push(_.commands.registerCommand("ag-multi.openPanel",()=>{_.commands.executeCommand("ag-multi.accountsView.focus")})),a.push(_.commands.registerCommand("ag-multi.addAccount",async()=>{await o.addAccountWorkflow()})),a.push(_.commands.registerCommand("ag-multi.switchAccount",async()=>{let d=await i.getAccountSummaries();if(d.length===0){_.window.showWarningMessage(e.t("extension.noAccountsToSwitch"));return}let u=(await o.getActiveAntigravityEmail())?.toLowerCase()??null,f=d.map(w=>{let A=u!==null&&w.email.toLowerCase()===u,S="?";return w.balances&&Object.keys(w.balances).length>0&&(S=Object.values(w.balances).map(h=>typeof h=="number"?h:h?.value??"?").join("/")),{label:`${A?"\u2705 ":""}${w.displayName}`,description:`${w.email} \xB7 ${S} Credits`,email:w.email}}),y=await _.window.showQuickPick(f,{placeHolder:e.t("extension.selectAccountToSwitch"),matchOnDescription:!0});y&&await o.switchAccountWorkflow(y.email)})),a.push(_.commands.registerCommand("ag-multi.refreshBalances",async()=>{await o.refreshBalancesWorkflow(!0)})),a.push(_.commands.registerCommand("ag-multi.setLanguage",async()=>{let d=[{label:e.t("webview.languageAuto"),description:"auto"},...e.getAvailableLocales().map(u=>({label:u.name,description:u.code}))],g=await _.window.showQuickPick(d,{placeHolder:e.t("commands.setLanguage.placeholder")});g&&(await _.workspace.getConfiguration("agMulti").update("language",g.description,_.ConfigurationTarget.Global),_.commands.executeCommand("ag-multi.openPanel"))})),a}0&&(module.exports={activate,deactivate});
