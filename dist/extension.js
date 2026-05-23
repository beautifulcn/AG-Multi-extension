"use strict";var et=Object.create;var se=Object.defineProperty;var tt=Object.getOwnPropertyDescriptor;var nt=Object.getOwnPropertyNames;var rt=Object.getPrototypeOf,ot=Object.prototype.hasOwnProperty;var Te=(d,t)=>()=>(d&&(t=d(d=0)),t);var Re=(d,t)=>()=>(t||d((t={exports:{}}).exports,t),t.exports),xe=(d,t)=>{for(var e in t)se(d,e,{get:t[e],enumerable:!0})},Ce=(d,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of nt(t))!ot.call(d,o)&&o!==e&&se(d,o,{get:()=>t[o],enumerable:!(n=tt(t,o))||n.enumerable});return d};var A=(d,t,e)=>(e=d!=null?et(rt(d)):{},Ce(t||!d||!d.__esModule?se(e,"default",{value:d,enumerable:!0}):e,d)),Pe=d=>Ce(se({},"__esModule",{value:!0}),d);var Le=Re((Et,at)=>{at.exports={common:{appName:"AG Multi",loading:"Loading...",error:"Error",success:"Success",confirm:"Confirm",cancel:"Cancel",save:"Save",delete:"Delete",edit:"Edit",refresh:"Refresh",close:"Close",yes:"Yes",no:"No",ok:"OK",back:"Back",next:"Next",settings:"Settings",search:"Search...",noResults:"No results found",retry:"Retry"},commands:{openPanel:{placeholder:"Account Manager panel will be implemented soon."},addAccount:{placeholder:"Add Account flow will be implemented soon."},switchAccount:{placeholder:"Switch Account flow will be implemented soon."},refreshBalances:{placeholder:"Balance refresh will be implemented soon."},setLanguage:{placeholder:"Select display language"}},accounts:{title:"Accounts",addButton:"Add Account",removeButton:"Remove Account",switchButton:"Switch",refreshButton:"Refresh",settingsButton:"Settings",noAccounts:"No accounts added yet",addFirstAccount:"Add your first account to get started",active:"Active",inactive:"Inactive",expired:"Expired",blocked:"Temporarily Blocked",alias:{title:"Account Alias",placeholder:"Enter a nickname for this account",save:"Save Alias"},confirmDelete:"Are you sure you want to remove this account?",deleteWarning:"This will permanently remove the account and its stored tokens.",balance:"{{amount}} credits",balanceOf:"{{amount}} / {{total}} credits",plan:{free:"Free",premium:"AI Premium",ultra:"AI Ultra",unknown:"Unknown Plan"},status:{active:"Active",lowBalance:"Low Balance",depleted:"Credits Depleted",expired:"Token Expired",error:"Connection Error"},sort:{byBalance:"Sort by Balance",byDate:"Sort by Date Added",byName:"Sort Alphabetically"},noExportAccounts:"No accounts to export.",preparingExport:"Preparing export data...",noValidExportData:"No valid data found to export.",saveBackup:"Save Backup",exportSuccess:"\u2705 Successfully exported {{count}} accounts (encrypted).",exportFailed:"\u274C Export failed: {{error}}",exportPasswordPrompt:"Set a password to protect this backup (min 6 characters)",exportPasswordPlaceholder:"Enter backup password",exportPasswordConfirm:"Confirm the backup password",passwordTooShort:"Password must be at least 6 characters",passwordMismatch:"\u274C Passwords do not match. Export cancelled.",importPasswordPrompt:"Enter the password used to encrypt this backup",importPasswordPlaceholder:"Enter backup password",wrongPassword:"\u274C Wrong password or corrupted file. Please try again.",legacyFormatWarning:"\u26A0\uFE0F This backup uses an older unencrypted format. Consider re-exporting with the new encrypted format for better security.",selectBackup:"Select Backup File",verifyingFile:"Verifying file...",invalidFile:"\u274C The selected file is invalid or corrupted.",noBackupData:"\u274C The file does not contain valid backup data.",incompleteAccount:"\u274C Account data for {{email}} is incomplete.",importingAccounts:"Importing accounts...",importSuccess:"\u2705 Successfully imported {{count}} accounts.",importSkipped:`
\u23ED\uFE0F Skipped {{count}} accounts (already exist).`,importFailed:"\u274C Import failed: {{error}}",confirmSwitch:`Are you sure you want to activate the account:
{{email}}?`,refreshingBalances:"Refreshing balances...",refreshingAccount:"Refreshing",refreshSuccess:"\u2705 All balances refreshed successfully.",cancelRefresh:"Cancel",refreshCancelled:"Refresh cancelled.",cancellingRefresh:"Cancelling...",confirmCancelTitle:"Cancel Refresh?",confirmCancelMessage:"Are you sure you want to stop updating balances?",confirmCancelYes:"Yes, Stop",confirmCancelNo:"Continue",models:"Models",availableModels:"Available Models ({{count}})",activate:"Activate",remove:"Remove",reAuthenticate:"Re-sign in",expiredBanner:"Session expired. Please sign in again to restore access.",noAvailableModels:"No models available",preferred:"Preferred",noAccountsRegistered:"No accounts registered yet.",addNewAccount:"\u2795 Add New Account",more:"More",exportAccounts:"Export Accounts",importAccounts:"Import Accounts",settings:"Settings",searchPlaceholder:"Search by name or email...",noSearchResults:"No accounts match your search."},statusBar:{noAccount:"No account",credits:"{{amount}} credits",tooltip:"Click to switch account"},notifications:{lowBalance:"\u26A0\uFE0F Low balance on {{email}}: {{amount}} credits remaining",depleted:"\u{1F534} Credits depleted on {{email}}! Switching to next account...",switched:"\u2705 Switched to {{email}} ({{amount}} credits)",tokenExpired:"\u{1F511} Token expired for {{email}}. Please re-authenticate.",connectionError:"\u274C Failed to connect to {{email}}",refreshComplete:"\u2705 All balances refreshed"},auth:{signingIn:"Signing in with Google...",waitingForBrowser:"Waiting for browser authentication...",authSuccess:"Successfully authenticated!",authFailed:"Authentication failed. Please try again.",browserOpened:"A browser window has been opened for sign-in.",reAuthenticating:"Re-authenticating {{email}}..."},settings:{title:"Settings",refreshInterval:{label:"Refresh Interval",description:"How often to refresh balance data (in minutes)"},autoRefresh:{label:"Auto-Refresh",description:"Automatically refresh balances when opening the panel"},lowCreditThreshold:{label:"Low Credit Threshold",description:"Warn when credits drop below this amount"},language:{label:"Language",description:"Display language for the extension"},export:"Export Settings",import:"Import Settings"},webview:{unspecified:"Unspecified",availableNow:"Available Now",renewsInDaysMins:"Renews in {{days}}d {{mins}}m",renewsInDaysHoursMins:"Renews in {{days}}d {{hours}}h {{mins}}m",renewsInHoursMins:"Renews in {{hours}}h {{mins}}m",selectThisModel:"Select this model",veryLowBalance:"Very low balance",showAvailableModels:"Show available models",activatePreferredModel:"Activate this preferred model",preferredModelSort:"Preferred Model for Sorting",noSelectionDefault:"None (Default Sort)",sortExplanation:"Accounts will be sorted by the balance of this model first.",loginRequired:"Sign in to an account to enable this option",activating:"Activating...",language:"Language",languageAuto:"Auto (System Default)",autoRefreshLabel:"Auto-Refresh Balances",autoRefreshDescription:"When enabled, balances are refreshed automatically when you open the panel.",refreshIntervalLabel:"Refresh Interval",refreshIntervalDescription:"Balances will refresh if more than this interval has passed since the last update.",intervalImmediate:"Immediately",interval5Min:"5 Minutes",interval15Min:"15 Minutes",interval30Min:"30 Minutes",interval1Hour:"1 Hour",interval1Day:"1 Day",immediateConfirmTitle:"\u26A0\uFE0F Warning",immediateConfirmMessage:"The 'Immediately' option is not recommended if you have more than 5 accounts, as it may cause account bans due to excessive requests. Are you sure you want to enable this option?",immediateConfirmYes:"Yes, Enable",immediateConfirmCancel:"Cancel",notAntigravityTitle:"Antigravity Required",notAntigravityMessage:"This extension is designed to work exclusively with the Antigravity code editor. It cannot function with other editors.",downloadAntigravity:"Download Antigravity"},service:{generatingDeviceProfile:"Generating device profile...",accountAddedErrorBalance:"Account {{email}} added, but fetching balance failed. Will retry later.",accountAddedSuccess:"Account {{email}} added successfully. Balances: [{{balances}}]",accountAddError:"Error adding account: {{error}}",missingLoginData:"Login data for {{email}} is missing. Please remove and add it again.",sessionExpiredFailed:"Session for {{email}} expired and failed to renew. Please re-authenticate.",refreshInProgress:"\u23F3 Balance refresh is already in progress...",refreshCooldown:"\u23F3 Please wait {{seconds}} seconds before refreshing again.",accountRemoved:"Account {{email}} and all its data removed successfully.",switchFailed:"Failed to switch to account {{email}}. Please check errors and try again.",reAuthSuccess:"\u2705 Session restored successfully for {{email}}.",reAuthFailed:"\u274C Re-authentication failed for {{email}}: {{error}}",reAuthEmailMismatch:"The signed-in account ({{actual}}) does not match the expected account ({{expected}}). Please sign in with the correct Google account."},stateDb:{outdatedAntigravity:`Installed Antigravity version is older than {{minVersion}} and not supported.
Please update Antigravity to version {{minVersion}} or newer to use account switching.`,dbNotFound:`Antigravity database not found.
Make sure you have launched Antigravity and logged in at least once.`,injectionFailed:`Failed to inject data into database: {{error}}
Try closing all other Antigravity windows and try again.`,reloadPrompt:"This window will close and Antigravity will be reopened with the new account."},oauth:{timeout:"Authentication timeout. Please try again.",authFailedTitle:"Authentication Failed",authFailedDetail:"An error occurred during authentication: {{error}}",authSuccessTitle:"Authentication Successful",authSuccessDetail:"The account has been successfully linked to the Antigravity extension. You can close this window and return to the editor.",noPorts:"No available ports to run local authentication server.",closeWindow:"Close Window"},authService:{noRefreshToken:"Refresh Token not received. Please try again and accept all permissions.",noEmail:"Email not retrieved. Please check permissions."},extension:{noAccountsToSwitch:"No accounts registered. Please add an account first.",selectAccountToSwitch:"Select the account you want to switch to"},switchPrompt:{title:"Successfully switched account to {{email}}",detail:"The editor needs to be reloaded to activate the new account. Would you like to reload now? (All open files will be automatically saved)",actionYes:"Reload Now",actionNo:"Later"},theme:{darkMode:"Dark Mode",lightMode:"Light Mode"}}});var _e=Re((St,it)=>{it.exports={common:{appName:"AG Multi",loading:"\u52A0\u8F7D\u4E2D...",error:"\u9519\u8BEF",success:"\u6210\u529F",confirm:"\u786E\u8BA4",cancel:"\u53D6\u6D88",save:"\u4FDD\u5B58",delete:"\u5220\u9664",edit:"\u7F16\u8F91",refresh:"\u5237\u65B0",close:"\u5173\u95ED",yes:"\u662F",no:"\u5426",ok:"\u786E\u5B9A",back:"\u8FD4\u56DE",next:"\u4E0B\u4E00\u6B65",settings:"\u8BBE\u7F6E",search:"\u641C\u7D22...",noResults:"\u672A\u627E\u5230\u7ED3\u679C",retry:"\u91CD\u8BD5"},commands:{openPanel:{placeholder:"\u8D26\u6237\u7BA1\u7406\u5668\u9762\u677F\u5373\u5C06\u63A8\u51FA\u3002"},addAccount:{placeholder:"\u6DFB\u52A0\u8D26\u6237\u6D41\u7A0B\u5373\u5C06\u63A8\u51FA\u3002"},switchAccount:{placeholder:"\u5207\u6362\u8D26\u6237\u6D41\u7A0B\u5373\u5C06\u63A8\u51FA\u3002"},refreshBalances:{placeholder:"\u4F59\u989D\u5237\u65B0\u529F\u80FD\u5373\u5C06\u63A8\u51FA\u3002"},setLanguage:{placeholder:"\u9009\u62E9\u663E\u793A\u8BED\u8A00"}},accounts:{title:"\u8D26\u6237",addButton:"\u6DFB\u52A0\u8D26\u6237",removeButton:"\u79FB\u9664\u8D26\u6237",switchButton:"\u5207\u6362",refreshButton:"\u5237\u65B0",settingsButton:"\u8BBE\u7F6E",noAccounts:"\u5C1A\u672A\u6DFB\u52A0\u4EFB\u4F55\u8D26\u6237",addFirstAccount:"\u6DFB\u52A0\u60A8\u7684\u7B2C\u4E00\u4E2A\u8D26\u6237\u4EE5\u5F00\u59CB\u4F7F\u7528",active:"\u6FC0\u6D3B",inactive:"\u672A\u6FC0\u6D3B",expired:"\u5DF2\u8FC7\u671F",blocked:"\u6682\u65F6\u9501\u5B9A",alias:{title:"\u8D26\u6237\u522B\u540D",placeholder:"\u8F93\u5165\u6B64\u8D26\u6237\u7684\u6635\u79F0",save:"\u4FDD\u5B58\u522B\u540D"},confirmDelete:"\u60A8\u786E\u5B9A\u8981\u79FB\u9664\u6B64\u8D26\u6237\u5417\uFF1F",deleteWarning:"\u8FD9\u5C06\u6C38\u4E45\u79FB\u9664\u8BE5\u8D26\u6237\u53CA\u5176\u5B58\u50A8\u7684\u4EE4\u724C\u3002",balance:"{{amount}} \u79EF\u5206",balanceOf:"{{amount}} / {{total}} \u79EF\u5206",plan:{free:"\u514D\u8D39\u7248",premium:"AI \u9AD8\u7EA7\u7248",ultra:"AI \u8D85\u7EA7\u7248",unknown:"\u672A\u77E5\u65B9\u6848"},status:{active:"\u6709\u6548",lowBalance:"\u4F59\u989D\u4E0D\u8DB3",depleted:"\u79EF\u5206\u8017\u5C3D",expired:"\u4EE4\u724C\u8FC7\u671F",error:"\u8FDE\u63A5\u9519\u8BEF"},sort:{byBalance:"\u6309\u4F59\u989D\u6392\u5E8F",byDate:"\u6309\u6DFB\u52A0\u65E5\u671F\u6392\u5E8F",byName:"\u6309\u5B57\u6BCD\u987A\u5E8F\u6392\u5E8F"},noExportAccounts:"\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u8D26\u6237\u3002",preparingExport:"\u6B63\u5728\u51C6\u5907\u5BFC\u51FA\u6570\u636E...",noValidExportData:"\u672A\u627E\u5230\u6709\u6548\u7684\u5BFC\u51FA\u6570\u636E\u3002",saveBackup:"\u4FDD\u5B58\u5907\u4EFD",exportSuccess:"\u2705 \u5DF2\u6210\u529F\u5BFC\u51FA {{count}} \u4E2A\u8D26\u6237\uFF08\u5DF2\u52A0\u5BC6\uFF09\u3002",exportFailed:"\u274C \u5BFC\u51FA\u5931\u8D25: {{error}}",exportPasswordPrompt:"\u8BBE\u7F6E\u5BC6\u7801\u4EE5\u4FDD\u62A4\u6B64\u5907\u4EFD\uFF08\u81F3\u5C11 6 \u4E2A\u5B57\u7B26\uFF09",exportPasswordPlaceholder:"\u8F93\u5165\u5907\u4EFD\u5BC6\u7801",exportPasswordConfirm:"\u786E\u8BA4\u5907\u4EFD\u5BC6\u7801",passwordTooShort:"\u5BC6\u7801\u957F\u5EA6\u5FC5\u987B\u81F3\u5C11\u4E3A 6 \u4E2A\u5B57\u7B26",passwordMismatch:"\u274C \u5BC6\u7801\u4E0D\u5339\u914D\u3002\u5BFC\u51FA\u5DF2\u53D6\u6D88\u3002",importPasswordPrompt:"\u8F93\u5165\u7528\u4E8E\u52A0\u5BC6\u6B64\u5907\u4EFD\u7684\u5BC6\u7801",importPasswordPlaceholder:"\u8F93\u5165\u5907\u4EFD\u5BC6\u7801",wrongPassword:"\u274C \u5BC6\u7801\u9519\u8BEF\u6216\u6587\u4EF6\u635F\u574F\u3002\u8BF7\u91CD\u8BD5\u3002",legacyFormatWarning:"\u26A0\uFE0F \u6B64\u5907\u4EFD\u4F7F\u7528\u8F83\u65E7\u7684\u672A\u52A0\u5BC6\u683C\u5F0F\u3002\u4E3A\u4E86\u66F4\u597D\u7684\u5B89\u5168\u6027\uFF0C\u8BF7\u8003\u8651\u4F7F\u7528\u65B0\u7684\u52A0\u5BC6\u683C\u5F0F\u91CD\u65B0\u5BFC\u51FA\u3002",selectBackup:"\u9009\u62E9\u5907\u4EFD\u6587\u4EF6",verifyingFile:"\u6B63\u5728\u9A8C\u8BC1\u6587\u4EF6...",invalidFile:"\u274C \u9009\u62E9\u7684\u6587\u4EF6\u65E0\u6548\u6216\u5DF2\u635F\u574F\u3002",noBackupData:"\u274C \u6587\u4EF6\u4E0D\u5305\u542B\u6709\u6548\u7684\u5907\u4EFD\u6570\u636E\u3002",incompleteAccount:"\u274C {{email}} \u7684\u8D26\u6237\u6570\u636E\u4E0D\u5B8C\u6574\u3002",importingAccounts:"\u6B63\u5728\u5BFC\u5165\u8D26\u6237...",importSuccess:"\u2705 \u5DF2\u6210\u529F\u5BFC\u5165 {{count}} \u4E2A\u8D26\u6237\u3002",importSkipped:`
\u23ED\uFE0F \u5DF2\u8DF3\u8FC7 {{count}} \u4E2A\u8D26\u6237\uFF08\u5DF2\u5B58\u5728\uFF09\u3002`,importFailed:"\u274C \u5BFC\u5165\u5931\u8D25: {{error}}",confirmSwitch:`\u60A8\u786E\u5B9A\u8981\u6FC0\u6D3B\u4EE5\u4E0B\u8D26\u6237\u5417\uFF1F
{{email}}`,refreshingBalances:"\u6B63\u5728\u5237\u65B0\u4F59\u989D...",refreshingAccount:"\u6B63\u5728\u5237\u65B0",refreshSuccess:"\u2705 \u6240\u6709\u4F59\u989D\u5237\u65B0\u6210\u529F\u3002",cancelRefresh:"\u53D6\u6D88",refreshCancelled:"\u5237\u65B0\u5DF2\u53D6\u6D88\u3002",cancellingRefresh:"\u6B63\u5728\u53D6\u6D88...",confirmCancelTitle:"\u53D6\u6D88\u5237\u65B0\uFF1F",confirmCancelMessage:"\u60A8\u786E\u5B9A\u8981\u505C\u6B62\u66F4\u65B0\u4F59\u989D\u5417\uFF1F",confirmCancelYes:"\u662F\u7684\uFF0C\u505C\u6B62",confirmCancelNo:"\u7EE7\u7EED",models:"\u6A21\u578B",availableModels:"\u53EF\u7528\u6A21\u578B ({{count}})",activate:"\u6FC0\u6D3B",remove:"\u79FB\u9664",reAuthenticate:"\u91CD\u65B0\u767B\u5F55",expiredBanner:"\u4F1A\u8BDD\u5DF2\u8FC7\u671F\u3002\u8BF7\u91CD\u65B0\u767B\u5F55\u4EE5\u6062\u590D\u8BBF\u95EE\u3002",noAvailableModels:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B",preferred:"\u9996\u9009",noAccountsRegistered:"\u5C1A\u672A\u6CE8\u518C\u4EFB\u4F55\u8D26\u6237\u3002",addNewAccount:"\u2795 \u6DFB\u52A0\u65B0\u8D26\u6237",more:"\u66F4\u591A",exportAccounts:"\u5BFC\u51FA\u8D26\u6237",importAccounts:"\u5BFC\u5165\u8D26\u6237",settings:"\u8BBE\u7F6E",searchPlaceholder:"\u6309\u540D\u79F0\u6216\u90AE\u7BB1\u641C\u7D22...",noSearchResults:"\u6CA1\u6709\u5339\u914D\u60A8\u641C\u7D22\u7684\u8D26\u6237\u3002"},statusBar:{noAccount:"\u65E0\u8D26\u6237",credits:"{{amount}} \u79EF\u5206",tooltip:"\u70B9\u51FB\u5207\u6362\u8D26\u6237"},notifications:{lowBalance:"\u26A0\uFE0F {{email}} \u4F59\u989D\u4E0D\u8DB3: \u5269\u4F59 {{amount}} \u79EF\u5206",depleted:"\u{1F534} {{email}} \u79EF\u5206\u5DF2\u8017\u5C3D\uFF01\u6B63\u5728\u5207\u6362\u5230\u4E0B\u4E00\u4E2A\u8D26\u6237...",switched:"\u2705 \u5DF2\u5207\u6362\u5230 {{email}} ({{amount}} \u79EF\u5206)",tokenExpired:"\u{1F511} {{email}} \u4EE4\u724C\u5DF2\u8FC7\u671F\u3002\u8BF7\u91CD\u65B0\u8BA4\u8BC1\u3002",connectionError:"\u274C \u65E0\u6CD5\u8FDE\u63A5\u5230 {{email}}",refreshComplete:"\u2705 \u6240\u6709\u4F59\u989D\u5DF2\u5237\u65B0"},auth:{signingIn:"\u6B63\u5728\u901A\u8FC7 Google \u767B\u5F55...",waitingForBrowser:"\u6B63\u5728\u7B49\u5F85\u6D4F\u89C8\u5668\u8BA4\u8BC1...",authSuccess:"\u8BA4\u8BC1\u6210\u529F\uFF01",authFailed:"\u8BA4\u8BC1\u5931\u8D25\u3002\u8BF7\u91CD\u8BD5\u3002",browserOpened:"\u5DF2\u6253\u5F00\u6D4F\u89C8\u5668\u7A97\u53E3\u8FDB\u884C\u767B\u5F55\u3002",reAuthenticating:"\u6B63\u5728\u91CD\u65B0\u8BA4\u8BC1 {{email}}..."},settings:{title:"\u8BBE\u7F6E",refreshInterval:{label:"\u5237\u65B0\u95F4\u9694",description:"\u5237\u65B0\u4F59\u989D\u6570\u636E\u7684\u9891\u7387\uFF08\u4EE5\u5206\u949F\u4E3A\u5355\u4F4D\uFF09"},autoRefresh:{label:"\u81EA\u52A8\u5237\u65B0",description:"\u6253\u5F00\u9762\u677F\u65F6\u81EA\u52A8\u5237\u65B0\u4F59\u989D"},lowCreditThreshold:{label:"\u4F4E\u79EF\u5206\u9608\u503C",description:"\u5F53\u79EF\u5206\u4F4E\u4E8E\u6B64\u503C\u65F6\u53D1\u51FA\u8B66\u544A"},language:{label:"\u8BED\u8A00",description:"\u6269\u5C55\u7A0B\u5E8F\u7684\u663E\u793A\u8BED\u8A00"},export:"\u5BFC\u51FA\u8BBE\u7F6E",import:"\u5BFC\u5165\u8BBE\u7F6E"},webview:{unspecified:"\u672A\u6307\u5B9A",availableNow:"\u73B0\u5728\u53EF\u7528",renewsInDaysMins:"{{days}}\u5929 {{mins}}\u5206\u540E\u66F4\u65B0",renewsInDaysHoursMins:"{{days}}\u5929 {{hours}}\u5C0F\u65F6 {{mins}}\u5206\u540E\u66F4\u65B0",renewsInHoursMins:"{{hours}}\u5C0F\u65F6 {{mins}}\u5206\u540E\u66F4\u65B0",selectThisModel:"\u9009\u62E9\u6B64\u6A21\u578B",veryLowBalance:"\u4F59\u989D\u975E\u5E38\u4F4E",showAvailableModels:"\u663E\u793A\u53EF\u7528\u6A21\u578B",activatePreferredModel:"\u6FC0\u6D3B\u6B64\u9996\u9009\u6A21\u578B",preferredModelSort:"\u9996\u9009\u6392\u5E8F\u6A21\u578B",noSelectionDefault:"\u65E0\uFF08\u9ED8\u8BA4\u6392\u5E8F\uFF09",sortExplanation:"\u8D26\u6237\u5C06\u4F18\u5148\u6839\u636E\u6B64\u6A21\u578B\u7684\u4F59\u989D\u8FDB\u884C\u6392\u5E8F\u3002",loginRequired:"\u767B\u5F55\u8D26\u6237\u4EE5\u542F\u7528\u6B64\u9009\u9879",activating:"\u6B63\u5728\u6FC0\u6D3B...",language:"\u8BED\u8A00",languageAuto:"\u81EA\u52A8\uFF08\u7CFB\u7EDF\u9ED8\u8BA4\uFF09",autoRefreshLabel:"\u81EA\u52A8\u5237\u65B0\u4F59\u989D",autoRefreshDescription:"\u542F\u7528\u540E\uFF0C\u6253\u5F00\u9762\u677F\u65F6\u5C06\u81EA\u52A8\u5237\u65B0\u4F59\u989D\u3002",refreshIntervalLabel:"\u5237\u65B0\u95F4\u9694",refreshIntervalDescription:"\u5982\u679C\u8DDD\u79BB\u4E0A\u6B21\u66F4\u65B0\u8D85\u8FC7\u6B64\u95F4\u9694\uFF0C\u4F59\u989D\u5C06\u81EA\u52A8\u5237\u65B0\u3002",intervalImmediate:"\u7ACB\u5373",interval5Min:"5 \u5206\u949F",interval15Min:"15 \u5206\u949F",interval30Min:"30 \u5206\u949F",interval1Hour:"1 \u5C0F\u65F6",interval1Day:"1 \u5929",immediateConfirmTitle:"\u26A0\uFE0F \u8B66\u544A",immediateConfirmMessage:"\u5982\u679C\u60A8\u62E5\u6709 5 \u4E2A\u4EE5\u4E0A\u8D26\u6237\uFF0C\u4E0D\u5EFA\u8BAE\u9009\u62E9\u201C\u7ACB\u5373\u201D\u9009\u9879\uFF0C\u56E0\u4E3A\u8FC7\u591A\u7684\u8BF7\u6C42\u53EF\u80FD\u4F1A\u5BFC\u81F4\u8D26\u6237\u88AB\u7981\u3002\u60A8\u786E\u5B9A\u8981\u542F\u7528\u6B64\u9009\u9879\u5417\uFF1F",immediateConfirmYes:"\u662F\u7684\uFF0C\u542F\u7528",immediateConfirmCancel:"\u53D6\u6D88",notAntigravityTitle:"\u9700\u8981 Antigravity",notAntigravityMessage:"\u6B64\u6269\u5C55\u7A0B\u5E8F\u4E13\u4E3A Antigravity \u4EE3\u7801\u7F16\u8F91\u5668\u8BBE\u8BA1\u3002\u5B83\u65E0\u6CD5\u5728\u5176\u4ED6\u7F16\u8F91\u5668\u4E2D\u8FD0\u884C\u3002",downloadAntigravity:"\u4E0B\u8F7D Antigravity"},service:{generatingDeviceProfile:"\u6B63\u5728\u751F\u6210\u8BBE\u5907\u914D\u7F6E\u6587\u4EF6...",accountAddedErrorBalance:"\u5DF2\u6DFB\u52A0\u8D26\u6237 {{email}}\uFF0C\u4F46\u83B7\u53D6\u4F59\u989D\u5931\u8D25\u3002\u7A0D\u540E\u5C06\u91CD\u8BD5\u3002",accountAddedSuccess:"\u8D26\u6237 {{email}} \u6DFB\u52A0\u6210\u529F\u3002\u4F59\u989D: [{{balances}}]",accountAddError:"\u6DFB\u52A0\u8D26\u6237\u65F6\u51FA\u9519: {{error}}",missingLoginData:"\u7F3A\u5C11 {{email}} \u7684\u767B\u5F55\u6570\u636E\u3002\u8BF7\u79FB\u9664\u5E76\u91CD\u65B0\u6DFB\u52A0\u3002",sessionExpiredFailed:"{{email}} \u7684\u4F1A\u8BDD\u5DF2\u8FC7\u671F\u4E14\u7EED\u8BA2\u5931\u8D25\u3002\u8BF7\u91CD\u65B0\u8BA4\u8BC1\u3002",refreshInProgress:"\u23F3 \u4F59\u989D\u5237\u65B0\u6B63\u5728\u8FDB\u884C\u4E2D...",refreshCooldown:"\u23F3 \u8BF7\u7B49\u5F85 {{seconds}} \u79D2\u540E\u518D\u5237\u65B0\u3002",accountRemoved:"\u8D26\u6237 {{email}} \u53CA\u5176\u6240\u6709\u6570\u636E\u5DF2\u6210\u529F\u79FB\u9664\u3002",switchFailed:"\u65E0\u6CD5\u5207\u6362\u5230\u8D26\u6237 {{email}}\u3002\u8BF7\u68C0\u67E5\u9519\u8BEF\u5E76\u91CD\u8BD5\u3002",reAuthSuccess:"\u2705 {{email}} \u7684\u4F1A\u8BDD\u5DF2\u6210\u529F\u6062\u590D\u3002",reAuthFailed:"\u274C {{email}} \u91CD\u65B0\u8BA4\u8BC1\u5931\u8D25: {{error}}",reAuthEmailMismatch:"\u767B\u5F55\u7684\u8D26\u6237 ({{actual}}) \u4E0E\u9884\u671F\u8D26\u6237 ({{expected}}) \u4E0D\u7B26\u3002\u8BF7\u4F7F\u7528\u6B63\u786E\u7684 Google \u8D26\u6237\u767B\u5F55\u3002"},stateDb:{outdatedAntigravity:`\u5B89\u88C5\u7684 Antigravity \u7248\u672C\u4F4E\u4E8E {{minVersion}}\uFF0C\u4E0D\u53D7\u652F\u6301\u3002
\u8BF7\u5C06 Antigravity \u66F4\u65B0\u5230\u7248\u672C {{minVersion}} \u6216\u66F4\u9AD8\u7248\u672C\u4EE5\u4F7F\u7528\u8D26\u6237\u5207\u6362\u529F\u80FD\u3002`,dbNotFound:`\u672A\u627E\u5230 Antigravity \u6570\u636E\u5E93\u3002
\u8BF7\u786E\u4FDD\u60A8\u5DF2\u542F\u52A8 Antigravity \u5E76\u81F3\u5C11\u767B\u5F55\u8FC7\u4E00\u6B21\u3002`,injectionFailed:`\u65E0\u6CD5\u5411\u6570\u636E\u5E93\u6CE8\u5165\u6570\u636E: {{error}}
\u8BF7\u5C1D\u8BD5\u5173\u95ED\u6240\u6709\u5176\u4ED6 Antigravity \u7A97\u53E3\u5E76\u91CD\u8BD5\u3002`,reloadPrompt:"\u6B64\u7A97\u53E3\u5C06\u5173\u95ED\uFF0CAntigravity \u5C06\u4F7F\u7528\u65B0\u8D26\u6237\u91CD\u65B0\u6253\u5F00\u3002"},oauth:{timeout:"\u8BA4\u8BC1\u8D85\u65F6\u3002\u8BF7\u91CD\u8BD5\u3002",authFailedTitle:"\u8BA4\u8BC1\u5931\u8D25",authFailedDetail:"\u8BA4\u8BC1\u8FC7\u7A0B\u4E2D\u51FA\u9519: {{error}}",authSuccessTitle:"\u8BA4\u8BC1\u6210\u529F",authSuccessDetail:"\u8D26\u6237\u5DF2\u6210\u529F\u5173\u8054\u5230 Antigravity \u6269\u5C55\u7A0B\u5E8F\u3002\u60A8\u53EF\u4EE5\u5173\u95ED\u6B64\u7A97\u53E3\u5E76\u8FD4\u56DE\u7F16\u8F91\u5668\u3002",noPorts:"\u6CA1\u6709\u53EF\u7528\u7AEF\u53E3\u7528\u4E8E\u8FD0\u884C\u672C\u5730\u8BA4\u8BC1\u670D\u52A1\u5668\u3002",closeWindow:"\u5173\u95ED\u7A97\u53E3"},authService:{noRefreshToken:"\u672A\u6536\u5230\u5237\u65B0\u4EE4\u724C\u3002\u8BF7\u91CD\u8BD5\u5E76\u63A5\u53D7\u6240\u6709\u6743\u9650\u3002",noEmail:"\u672A\u83B7\u53D6\u5230\u90AE\u7BB1\u3002\u8BF7\u68C0\u67E5\u6743\u9650\u3002"},extension:{noAccountsToSwitch:"\u672A\u6CE8\u518C\u4EFB\u4F55\u8D26\u6237\u3002\u8BF7\u5148\u6DFB\u52A0\u8D26\u6237\u3002",selectAccountToSwitch:"\u9009\u62E9\u60A8\u8981\u5207\u6362\u5230\u7684\u8D26\u6237"},switchPrompt:{title:"\u5DF2\u6210\u529F\u5207\u6362\u5230\u8D26\u6237 {{email}}",detail:"\u7F16\u8F91\u5668\u9700\u8981\u91CD\u65B0\u52A0\u8F7D\u4EE5\u6FC0\u6D3B\u65B0\u8D26\u6237\u3002\u60A8\u60F3\u73B0\u5728\u91CD\u65B0\u52A0\u8F7D\u5417\uFF1F\uFF08\u6240\u6709\u6253\u5F00\u7684\u6587\u4EF6\u5C06\u81EA\u52A8\u4FDD\u5B58\uFF09",actionYes:"\u73B0\u5728\u91CD\u65B0\u52A0\u8F7D",actionNo:"\u7A0D\u540E"},theme:{darkMode:"\u6DF1\u8272\u6A21\u5F0F",lightMode:"\u6D45\u8272\u6A21\u5F0F"}}});var Oe={};xe(Oe,{API:()=>z,DEFAULTS:()=>pt,EXTENSION_DISPLAY_NAME:()=>lt,EXTENSION_ID:()=>ct,EXTENSION_PREFIX:()=>dt,OAUTH:()=>C,PERSONAL_EMAIL_DOMAINS:()=>Ae,SECRET_KEYS:()=>_,SENTINEL_KEYS:()=>ut,STATE_DB_KEYS:()=>M,STORAGE_JSON_KEYS:()=>Y,STORAGE_KEYS:()=>P});var ct,lt,dt,C,z,P,_,M,ut,pt,Ae,Y,H=Te(()=>{"use strict";ct="ag-multi",lt="AG Multi",dt="ag-multi",C={CLIENT_ID:"1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com",CLIENT_SECRET:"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",REDIRECT_PATH:"/oauth-callback",PORTS:[8888,8889,8890,8891,8892],SCOPES:["https://www.googleapis.com/auth/cloud-platform","https://www.googleapis.com/auth/userinfo.email","https://www.googleapis.com/auth/userinfo.profile","https://www.googleapis.com/auth/cclog","https://www.googleapis.com/auth/experimentsandconfigs"],TOKEN_URL:"https://oauth2.googleapis.com/token",AUTH_URL:"https://accounts.google.com/o/oauth2/v2/auth",USERINFO_URL:"https://www.googleapis.com/oauth2/v2/userinfo"},z={LOAD_CODE_ASSIST:"https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist",FETCH_CREDITS:"https://cloudcode-pa.googleapis.com/v1internal:fetchCredits",DAILY_LOAD_CODE_ASSIST:"https://daily-cloudcode-pa.googleapis.com/v1internal:loadCodeAssist",FETCH_MODELS_URLS:["https://daily-cloudcode-pa.sandbox.googleapis.com/v1internal:fetchAvailableModels","https://daily-cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels","https://cloudcode-pa.googleapis.com/v1internal:fetchAvailableModels"],DEFAULT_VERSION:"1.22.2"},P={ACCOUNTS_LIST:"antigravity.accounts.list",ACTIVE_ACCOUNT:"antigravity.accounts.active",ALIASES:"antigravity.accounts.aliases",LAST_REFRESH:"antigravity.accounts.lastRefresh",SETTINGS:"antigravity.settings",PREFERRED_MODEL:"antigravity.settings.preferredModel",BALANCES_LAST_REFRESHED:"antigravity.balances.lastRefreshedAt"},_={REFRESH_TOKEN:d=>`antigravity.account.${d}.refreshToken`,ACCESS_TOKEN:d=>`antigravity.account.${d}.accessToken`,METADATA:d=>`antigravity.account.${d}.metadata`},M={OAUTH_TOKEN:"antigravityUnifiedStateSync.oauthToken",USER_STATUS:"antigravityUnifiedStateSync.userStatus",ENTERPRISE_PREFS:"antigravityUnifiedStateSync.enterprisePreferences",AUTH_STATUS:"antigravityAuthStatus",ONBOARDING:"antigravityOnboarding",LEGACY:"google.antigravity",TELEMETRY_SERVICE_MACHINE_ID:"telemetry.serviceMachineId",STORAGE_SERVICE_MACHINE_ID:"storage.serviceMachineId",TELEMETRY_FIRST_SESSION_DATE:"telemetry.firstSessionDate",TELEMETRY_LAST_SESSION_DATE:"telemetry.lastSessionDate",TELEMETRY_CURRENT_SESSION_DATE:"telemetry.currentSessionDate"},ut={OAUTH_TOKEN:"oauthTokenInfoSentinelKey",USER_STATUS:"userStatusSentinelKey",ENTERPRISE_PROJECT:"enterpriseGcpProjectId"},pt={REFRESH_INTERVAL_MS:15*60*1e3,LOW_CREDIT_THRESHOLD:100,BUSY_TIMEOUT_MS:3e3,MAX_RETRIES:3,RETRY_DELAY_MS:150},Ae=["@gmail.com","@googlemail.com","@outlook.com","@hotmail.com","@live.com","@yahoo.com","@icloud.com","@me.com","@aol.com","@protonmail.com","@proton.me","@mail.com","@yandex.com","@zoho.com"],Y={MACHINE_ID:"telemetry.machineId",MAC_MACHINE_ID:"telemetry.macMachineId",DEV_DEVICE_ID:"telemetry.devDeviceId",SQM_ID:"telemetry.sqmId",SERVICE_MACHINE_ID:"storage.serviceMachineId"}});var We={};xe(We,{generateDeviceProfile:()=>me,generatePlausibleFirstSessionDate:()=>Ve});function me(){return{machineId:`auth0|user_${ne.randomBytes(16).toString("hex")}`,macMachineId:ne.randomUUID(),devDeviceId:ne.randomUUID(),sqmId:`{${ne.randomUUID().toUpperCase()}}`,firstSessionDate:Ve()}}function Ve(){let d=Date.now(),t=30,n=t+Math.floor(Math.random()*(90-t+1)),o=Math.floor(Math.random()*864e5);return new Date(d-n*864e5+o).toUTCString()}var ne,Ie=Te(()=>{"use strict";ne=A(require("crypto"))});var bt={};xe(bt,{activate:()=>vt,deactivate:()=>wt});module.exports=Pe(bt);var I=A(require("vscode"));var Me=A(require("vscode")),De=(o=>(o[o.DEBUG=0]="DEBUG",o[o.INFO=1]="INFO",o[o.WARN=2]="WARN",o[o.ERROR=3]="ERROR",o))(De||{}),l=class d{static instance;outputChannel;level=1;constructor(){this.outputChannel=Me.window.createOutputChannel("AG Multi")}static getInstance(){return d.instance||(d.instance=new d),d.instance}setLevel(t){this.level=t}debug(t,...e){this.log(0,t,...e)}info(t,...e){this.log(1,t,...e)}warn(t,...e){this.log(2,t,...e)}error(t,...e){this.log(3,t,...e)}show(){this.outputChannel.show(!0)}dispose(){this.outputChannel.dispose()}log(t,e,...n){if(t<this.level)return;let o=new Date().toISOString(),r=De[t].padEnd(5),a=n.length>0?` | ${JSON.stringify(n)}`:"",i=`[${o}] [${r}] ${e}${a}`;this.outputChannel.appendLine(i),t===3&&console.error(`[AG Multi] ${e}`,...n)}};var v=class d{static instance;currentLocale="en";locales=new Map;flatCache=new Map;constructor(){this.registerBuiltInLocales()}static getInstance(){return d.instance||(d.instance=new d),d.instance}setLocale(t){this.locales.has(t)||(l.getInstance().warn(`Locale '${t}' not found, falling back to 'en'`),t="en"),this.currentLocale=t}getLocale(){return this.currentLocale}getLocaleInfo(){return this.locales.get(this.currentLocale).info}getAvailableLocales(){return Array.from(this.locales.values()).map(t=>t.info)}t(t,e){let o=this.getFlatTranslations(this.currentLocale)[t];if(o===void 0&&(this.currentLocale!=="en"&&(o=this.getFlatTranslations("en")[t]),o===void 0))return l.getInstance().warn(`Missing translation key: '${t}' for locale '${this.currentLocale}'`),t;if(e)for(let[r,a]of Object.entries(e))o=o.replace(new RegExp(`\\{\\{${r}\\}\\}`,"g"),String(a));return o}registerLocale(t,e){this.locales.set(t.code,{info:t,translations:e}),this.flatCache.delete(t.code),l.getInstance().info(`Locale registered: ${t.code} (${t.name})`)}isRtl(){return this.getLocaleInfo().dir==="rtl"}getFlatTranslations(t){if(this.flatCache.has(t))return this.flatCache.get(t);let e=this.locales.get(t);if(!e)return{};let n=this.flattenObject(e.translations);return this.flatCache.set(t,n),n}flattenObject(t,e=""){let n={};for(let[o,r]of Object.entries(t)){let a=e?`${e}.${o}`:o;typeof r=="string"?n[a]=r:Object.assign(n,this.flattenObject(r,a))}return n}registerBuiltInLocales(){this.registerLocale({code:"en",name:"English",dir:"ltr"},Le()),this.registerLocale({code:"zh-CN",name:"\u7B80\u4F53\u4E2D\u6587",dir:"ltr"},_e())}};var Be=A(require("vscode")),st="agMulti",U=class d{static instance;context=null;constructor(){}static getInstance(){return d.instance||(d.instance=new d),d.instance}initialize(t){this.context=t}getLanguage(){return this.getConfig().get("language","auto")}isAutoRefreshEnabled(){return this.getConfig().get("autoRefreshEnabled",!0)}getRefreshIntervalMinutes(){return this.getConfig().get("refreshIntervalMinutes",15)}getLowCreditThreshold(){return this.getConfig().get("lowCreditThreshold",100)}getContext(){if(!this.context)throw new Error("ExtensionConfig not initialized. Call initialize() first.");return this.context}getConfig(){return Be.workspace.getConfiguration(st)}};var de=A(require("vscode"));H();var $e=A(require("http")),Ne=A(require("url"));H();var ce=class{server=null;currentPort=null;async start(){return this.server=$e.createServer(),this.currentPort=await this.listenOnAvailablePort(C.PORTS,0),l.getInstance().info(`OAuth Server started successfully on port ${this.currentPort}`),this.currentPort}async waitForAuthCode(t=5*60*1e3){let e=v.getInstance();if(!this.server)throw new Error("OAuth Server has not been started.");return new Promise((n,o)=>{let r,a=()=>{r&&clearTimeout(r),this.server&&(this.server.close(),this.server=null)};r=setTimeout(()=>{a(),o(new Error(e.t("oauth.timeout")))},t),this.server.on("request",(i,s)=>{let u=Ne.parse(i.url||"",!0);if(u.pathname===C.REDIRECT_PATH){let c=u.query.code,g=u.query.error;if(g){s.writeHead(400,{"Content-Type":"text/html; charset=utf-8"}),s.end(this.getHtmlResponse(e.t("oauth.authFailedTitle"),e.t("oauth.authFailedDetail",{error:g}),!1)),a(),o(new Error(`OAuth Error: ${g}`));return}if(c){s.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),s.end(this.getHtmlResponse(e.t("oauth.authSuccessTitle"),e.t("oauth.authSuccessDetail"),!0)),a(),n(c);return}}else s.writeHead(404),s.end()})})}listenOnAvailablePort(t,e){return new Promise((n,o)=>{if(e>=t.length){let a=v.getInstance();return o(new Error(a.t("oauth.noPorts")))}let r=t[e];this.server.once("error",a=>{a.code==="EADDRINUSE"?(l.getInstance().warn(`Port ${r} is in use, trying next port...`),n(this.listenOnAvailablePort(t,e+1))):o(a)}),this.server.listen(r,"127.0.0.1",()=>{this.server.removeAllListeners("error"),n(r)})})}getHtmlResponse(t,e,n){let o=n?"#22c55e":"#ef4444",r=n?"\u2705":"\u274C";return`
      <!DOCTYPE html>
      <html lang="${v.getInstance().getLocale()}" dir="${v.getInstance().isRtl()?"rtl":"ltr"}">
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
            border-top: 4px solid ${o};
            max-width: 450px;
            width: 100%;
          }
          h1 { 
            color: ${o}; 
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
          <div class="icon">${r}</div>
          <h1>${t}</h1>
          <p id="main-message">${e}</p>
          <button id="close-btn" class="btn" onclick="handleClose()">${v.getInstance().t("oauth.closeWindow")}</button>
          <div id="fallback-msg" class="secondary-msg">
            ${v.getInstance().getLocale().startsWith("zh")?"\u5982\u679C\u7A97\u53E3\u6CA1\u6709\u81EA\u52A8\u5173\u95ED\uFF0C\u8BF7\u624B\u52A8\u5173\u95ED\u6B64\u6807\u7B7E\u9875\u3002":"If the window didn't close, you can safely close this tab manually."}
          </div>
        </div>
        <script>
          function handleClose() {
            window.close();
            // If window.close() failed to execute immediately (blocked by browser),
            // show the fallback message.
            document.getElementById('fallback-msg').style.display = 'block';
            document.getElementById('close-btn').innerText = '${v.getInstance().getLocale().startsWith("zh")?"\u8BF7\u624B\u52A8\u5173\u95ED":"Close Manually"}';
          }

          // Attempt to auto-close the window after 3 seconds on success
          if (${n}) {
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
    `}};var le=class{async login(){let t=new ce;try{let e=await t.start(),n=`http://localhost:${e}${C.REDIRECT_PATH}`,o=new URL(C.AUTH_URL);o.searchParams.append("client_id",C.CLIENT_ID),o.searchParams.append("redirect_uri",n),o.searchParams.append("response_type","code"),o.searchParams.append("scope",C.SCOPES.join(" ")),o.searchParams.append("access_type","offline"),o.searchParams.append("prompt","consent"),o.searchParams.append("include_granted_scopes","true"),l.getInstance().info(`Opening browser for OAuth on port ${e}...`),await de.env.openExternal(de.Uri.parse(o.toString()));let r=await t.waitForAuthCode();l.getInstance().info("OAuth code received successfully.");let a=await this.exchangeCodeForTokens(r,n),i=await this.fetchUserProfile(a.accessToken);return l.getInstance().info(`Successfully authenticated user: ${i.email}`),{tokens:a,profile:i}}catch(e){throw l.getInstance().error("Login flow failed",e),e}}async exchangeCodeForTokens(t,e){let n=new URLSearchParams({client_id:C.CLIENT_ID,client_secret:C.CLIENT_SECRET,code:t,redirect_uri:e,grant_type:"authorization_code"});try{let o=await fetch(C.TOKEN_URL,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:n.toString()});if(!o.ok){let a=await o.text();throw new Error(`Token exchange failed: ${o.status} - ${a}`)}let r=await o.json();if(!r.refresh_token){let a=v.getInstance();throw new Error(a.t("authService.noRefreshToken"))}return{accessToken:r.access_token,refreshToken:r.refresh_token,expiresIn:r.expires_in}}catch(o){throw new Error(`Authentication token exchange failed: ${o.message}`)}}async refreshAccessToken(t){let e=new URLSearchParams({client_id:C.CLIENT_ID,client_secret:C.CLIENT_SECRET,refresh_token:t,grant_type:"refresh_token"});try{let n=await fetch(C.TOKEN_URL,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:e.toString()});if(!n.ok)throw new Error(`Token refresh failed with status: ${n.status}`);let o=await n.json();return{accessToken:o.access_token,refreshToken:t,expiresIn:o.expires_in}}catch(n){throw l.getInstance().error("Error refreshing token",n),new Error(`Failed to refresh token: ${n.message}`)}}async fetchUserProfile(t){try{let e=await fetch(C.USERINFO_URL,{headers:{Authorization:`Bearer ${t}`}});if(!e.ok)throw new Error(`Profile fetch failed: ${e.status}`);let n=await e.json();if(!n.email){let o=v.getInstance();throw new Error(o.t("authService.noEmail"))}return{email:n.email,name:n.name||n.email.split("@")[0],picture:n.picture}}catch(e){throw new Error(`Could not retrieve user profile: ${e.message}`)}}};H();var ee=class{static getUserAgent(){let t=z.DEFAULT_VERSION,e=process.platform==="win32"?"windows":process.platform==="darwin"?"darwin":"linux",n=process.arch==="arm64"?"arm64":"amd64";return`antigravity/${t} ${e}/${n}`}static async request(t,e={}){let n={"User-Agent":this.getUserAgent(),"Content-Type":"application/json",...e.headers};e.accessToken&&(n.Authorization=`Bearer ${e.accessToken}`);let o={method:e.method||"GET",headers:n};e.body&&(o.body=JSON.stringify(e.body));try{let r=await fetch(t,o);if(!r.ok)throw new Error(`API Error: ${r.status} ${r.statusText}`);let a=await r.text();return a?JSON.parse(a):{}}catch(r){throw l.getInstance().error(`API Request failed for ${t}`,r.message),r}}};H();var ue=class{async getBalanceInfo(t){let e={balances:{},plan:"unknown",hasError:!1};try{l.getInstance().debug("Attempting primary loadCodeAssist...");let n=await this.tryLoadCodeAssist(t);if(n&&(e.plan=this.parsePlanName(n.planName),e.projectId=n.projectId,n.balances&&Object.keys(n.balances).length>0&&(e.balances=n.balances)),Object.keys(e.balances).length===0){l.getInstance().debug("Attempting fallback daily loadCodeAssist...");let r=await this.tryFallbackLoadCodeAssist(t);r&&(e.plan==="unknown"&&(e.plan=this.parsePlanName(r.planName)),e.projectId||(e.projectId=r.projectId),r.balances&&Object.keys(r.balances).length>0&&(e.balances=r.balances))}l.getInstance().debug("Attempting to fetch available models...");let o=await this.tryFetchAvailableModels(t,e.projectId);Object.keys(o).length>0&&(e.balances={...e.balances,...o}),Object.keys(e.balances).length===0?(l.getInstance().warn("Could not extract credit balances from any API endpoints."),e.hasError=!0):l.getInstance().info(`Final balances retrieved: ${JSON.stringify(e.balances)}`)}catch(n){l.getInstance().error("Critical failure in getBalanceInfo",n),e.hasError=!0}return e}async tryLoadCodeAssist(t){try{let e=await ee.request(z.LOAD_CODE_ASSIST,{method:"POST",body:{metadata:{ideType:"ANTIGRAVITY"}},accessToken:t}),n=this.parseCodeAssistData(e);if(n&&n.balances)for(let[o,r]of Object.entries(n.balances))l.getInstance().debug(`[tryLoadCodeAssist] Model: ${o}, Remaining Balance: ${r}`);return n}catch{return l.getInstance().debug("Primary loadCodeAssist failed or returned 404"),null}}async tryFallbackLoadCodeAssist(t){try{let e=await ee.request(z.DAILY_LOAD_CODE_ASSIST,{method:"POST",body:{metadata:{ide_type:"ANTIGRAVITY",ide_version:z.DEFAULT_VERSION,ide_name:"antigravity"}},accessToken:t});return this.parseCodeAssistData(e)}catch{return l.getInstance().debug("Fallback loadCodeAssist failed"),null}}async tryFetchAvailableModels(t,e){let n={},o=e?{project:e}:{};for(let r of z.FETCH_MODELS_URLS)try{l.getInstance().debug(`Attempting fetchAvailableModels at ${r}...`);let a=await ee.request(r,{method:"POST",body:o,accessToken:t});if(a&&a.models){for(let[i,s]of Object.entries(a.models))if(s.quotaInfo){let u=s.quotaInfo.remainingFraction!==void 0?s.quotaInfo.remainingFraction:0;n[i]={value:Math.round(u*100),resetTime:s.quotaInfo.resetTime}}if(Object.keys(n).length>0)return l.getInstance().info(`Successfully fetched model quotas from ${r}`),n}}catch{l.getInstance().debug(`Failed to fetch models from ${r}`)}return n}parseCodeAssistData(t){if(!t)return null;let e={},n;if(t.paidTier){n=t.paidTier.name;let o=t.paidTier.availableCredits;Array.isArray(o)&&o.length>0&&o.forEach(r=>{let a=(r.creditType||r.modelName||r.modelId||r.id||r.name||"default").toString().toLowerCase(),i=r.creditAmount;i===void 0&&(i=r.amount||r.remaining||r.credits),i===void 0&&(i=0);let s=parseInt(i.toString(),10);isNaN(s)||(e[a]=s)})}return!n&&t.currentTier&&(n=t.currentTier.name),{balances:Object.keys(e).length>0?e:void 0,planName:n,projectId:t.cloudaicompanionProject}}parsePlanName(t){if(!t)return"unknown";let e=t.toLowerCase();return e.includes("ultra")?"ultra":e.includes("premium")?"premium":e.includes("free")||e.includes("standard")?"free":"unknown"}};H();var pe=class{constructor(t){this.context=t}async getAllAccounts(){return this.context.globalState.get(P.ACCOUNTS_LIST,[])}async getAccount(t){return(await this.getAllAccounts()).find(n=>n.email===t)||null}async saveAccount(t){let e=await this.getAllAccounts(),n=e.findIndex(r=>r.email===t.email),o={email:t.email,name:t.name,avatarUrl:t.avatarUrl,projectId:t.projectId,plan:"unknown",status:"active",balances:{},addedAt:new Date().toISOString(),isActive:!1,hasDeviceProfile:!1};return n>=0?e[n]={...e[n],...o,addedAt:e[n].addedAt}:e.push(o),await this.context.globalState.update(P.ACCOUNTS_LIST,e),await this.storeTokens(t.email,{accessToken:t.accessToken,refreshToken:t.refreshToken,expiresAt:t.expiresAt}),l.getInstance().info(`Account saved/updated: ${t.email}`),o}async removeAccount(t){let n=(await this.getAllAccounts()).filter(o=>o.email!==t);await this.context.globalState.update(P.ACCOUNTS_LIST,n),await this.context.secrets.delete(_.REFRESH_TOKEN(t)),await this.context.secrets.delete(_.ACCESS_TOKEN(t)),await this.context.secrets.delete(_.METADATA(t)),l.getInstance().info(`Account removed: ${t}`)}async updateAccount(t,e){let n=await this.getAllAccounts(),o=n.findIndex(r=>r.email===t);o>=0&&(n[o]={...n[o],...e},await this.context.globalState.update(P.ACCOUNTS_LIST,n))}async getActiveAccountEmail(){return this.context.globalState.get(P.ACTIVE_ACCOUNT,null)}async setActiveAccount(t){let n=(await this.getAllAccounts()).map(o=>({...o,isActive:o.email===t}));await this.context.globalState.update(P.ACCOUNTS_LIST,n),await this.context.globalState.update(P.ACTIVE_ACCOUNT,t),l.getInstance().info(`Active account set to: ${t}`)}async storeTokens(t,e){await this.context.secrets.store(_.REFRESH_TOKEN(t),e.refreshToken),await this.context.secrets.store(_.ACCESS_TOKEN(t),e.accessToken),await this.context.secrets.store(_.METADATA(t),JSON.stringify({expiresAt:e.expiresAt}))}async getTokens(t){try{let e=await this.context.secrets.get(_.REFRESH_TOKEN(t)),n=await this.context.secrets.get(_.ACCESS_TOKEN(t)),o=await this.context.secrets.get(_.METADATA(t));if(!e||!n)return null;let r=o?JSON.parse(o):{expiresAt:0};return{refreshToken:e,accessToken:n,expiresAt:r.expiresAt}}catch(e){return l.getInstance().error(`Failed to retrieve tokens for ${t}`,e),null}}async getAccountSummaries(){return(await this.getAllAccounts()).map(e=>({email:e.email,displayName:e.alias||e.name||e.email,avatarUrl:e.avatarUrl,balances:e.balances,status:e.status,isActive:e.isActive}))}deviceProfileKey(t){return`antigravity.account.${t}.deviceProfile`}async storeDeviceProfile(t,e){await this.context.secrets.store(this.deviceProfileKey(t),JSON.stringify(e)),await this.updateAccount(t,{hasDeviceProfile:!0}),l.getInstance().info(`Device profile stored securely for: ${t}`)}async getDeviceProfile(t){try{let e=await this.context.secrets.get(this.deviceProfileKey(t));return e?JSON.parse(e):null}catch(e){return l.getInstance().error(`Failed to retrieve device profile for ${t}`,e),null}}async getPreferredModel(){return this.context.globalState.get(P.PREFERRED_MODEL,null)}async setPreferredModel(t){await this.context.globalState.update(P.PREFERRED_MODEL,t),l.getInstance().info(`Preferred model set to: ${t||"(none)"}`)}async getBalancesLastRefreshed(){return this.context.globalState.get(P.BALANCES_LAST_REFRESHED,0)}async setBalancesLastRefreshed(t){await this.context.globalState.update(P.BALANCES_LAST_REFRESHED,t)}};var j=A(require("vscode")),S=A(require("fs")),O=A(require("path")),He=require("child_process");var ge=A(require("os")),B=A(require("path")),Fe=A(require("fs")),te=class{static getAntigravityDataPath(){let t=ge.platform(),e=ge.homedir(),n=["Antigravity IDE","Antigravity"],o="";switch(t){case"win32":o=process.env.APPDATA||B.join(e,"AppData","Roaming");break;case"darwin":o=B.join(e,"Library","Application Support");break;case"linux":o=process.env.XDG_CONFIG_HOME||B.join(e,".config");break;default:throw new Error(`Unsupported operating system: ${t}`)}for(let r of n){let a=B.join(o,r);if(Fe.existsSync(a))return a}return B.join(o,"Antigravity IDE")}static getVscdbPath(){return B.join(this.getAntigravityDataPath(),"User","globalStorage","state.vscdb")}static resolveExtensionPath(t,e){return B.isAbsolute(e)?e:B.join(t,e)}static getStorageJsonPath(){return B.join(this.getAntigravityDataPath(),"storage.json")}};var V=class{static concatBytes(...t){let e=t.reduce((r,a)=>r+a.length,0),n=new Uint8Array(e),o=0;for(let r of t)n.set(r,o),o+=r.length;return n}static encodeVarint(t){let e=[],n=BigInt(t);for(;n>=128n;)e.push(Number(n&127n|128n)),n>>=7n;return e.push(Number(n)),new Uint8Array(e)}static encodeVarintField(t,e){let n=t<<3|0,o=this.encodeVarint(n),r=this.encodeVarint(e);return this.concatBytes(o,r)}static encodeLenDelimField(t,e){let n=t<<3|2,o=this.encodeVarint(n),r=this.encodeVarint(e.length),a=new Uint8Array(o.length+r.length+e.length);return a.set(o,0),a.set(r,o.length),a.set(e,o.length+r.length),a}static encodeStringField(t,e){let o=new TextEncoder().encode(e);return this.encodeLenDelimField(t,o)}static createOAuthInfo(t,e,n,o=!1,r,a){if(o&&a){let{PERSONAL_EMAIL_DOMAINS:f}=(H(),Pe(Oe)),T=a.toLowerCase();f.some(L=>T.endsWith(L))&&(o=!1)}let i=this.encodeStringField(1,t),s=this.encodeStringField(2,"Bearer"),u=this.encodeStringField(3,e),g=this.encodeVarint(8),p=this.encodeVarint(n),h=new Uint8Array(g.length+p.length);h.set(g,0),h.set(p,g.length);let y=this.encodeLenDelimField(4,h),w=r?this.encodeStringField(5,r):new Uint8Array,k=o?this.encodeVarintField(6,1):new Uint8Array;return this.concatBytes(i,s,u,y,w,k)}static createUnifiedStateEntry(t,e){let n=Buffer.from(e).toString("base64"),o=this.encodeStringField(1,n),r=this.concatBytes(this.encodeStringField(1,t),this.encodeLenDelimField(2,o)),a=this.encodeLenDelimField(1,r);return Buffer.from(a).toString("base64")}static buildDataEntryBytes(t,e){let n=this.encodeStringField(1,e);return this.concatBytes(this.encodeStringField(1,t),this.encodeLenDelimField(2,n))}static createMultiEntryTopic(t){let e=t.map(o=>this.encodeLenDelimField(1,this.buildDataEntryBytes(o.sentinelKey,o.value))),n=this.concatBytes(...e);return Buffer.from(n).toString("base64")}static createUnifiedOAuthToken(t,e,n,o=!1,r,a){let i=this.createOAuthInfo(t,e,n,o,r,a);return this.createUnifiedStateEntry("oauthTokenInfoSentinelKey",i)}static createMinimalUserStatusPayload(t){return this.concatBytes(this.encodeStringField(3,t),this.encodeStringField(7,t))}static createStringValuePayload(t){return this.encodeStringField(3,t)}};H();var Ue=A(require("os")),J=A(require("path")),Ee=A(require("fs")),he=require("child_process");var Se="1.16.5";function je(){try{let d=Ue.platform();return d==="win32"?ht():d==="darwin"?ft():mt()}catch(d){return l.getInstance().warn("Failed to detect Antigravity version",d),null}}function Ke(d){return gt(d.short,Se)>=0}function gt(d,t){let e=d.split(".").map(Number),n=t.split(".").map(Number),o=Math.max(e.length,n.length);for(let r=0;r<o;r++){let a=e[r]||0,i=n[r]||0;if(a>i)return 1;if(a<i)return-1}return 0}function ht(){let d=[J.join(process.env.LOCALAPPDATA||"","Programs","Antigravity IDE","Antigravity IDE.exe"),J.join(process.env.PROGRAMFILES||"","Antigravity IDE","Antigravity IDE.exe"),J.join(process.env.LOCALAPPDATA||"","Programs","Antigravity IDE","Antigravity.exe"),J.join(process.env.PROGRAMFILES||"","Antigravity IDE","Antigravity.exe"),J.join(process.env.LOCALAPPDATA||"","Programs","Antigravity","Antigravity.exe"),J.join(process.env.PROGRAMFILES||"","Antigravity","Antigravity.exe")];for(let t of d)if(Ee.existsSync(t))try{let e=(0,he.execSync)(`powershell -NoProfile -Command "(Get-Item '${t}').VersionInfo.FileVersion"`,{encoding:"utf-8",timeout:5e3}).trim();if(e&&/^\d+\.\d+/.test(e))return{full:e,short:ze(e)}}catch{l.getInstance().debug(`Failed to read version from ${t}`)}return null}function ft(){let d=["/Applications/Antigravity IDE.app/Contents/Info.plist","/Applications/Antigravity.app/Contents/Info.plist"];for(let t of d)if(Ee.existsSync(t))try{let e=(0,he.execSync)(`/usr/libexec/PlistBuddy -c "Print :CFBundleShortVersionString" "${t}"`,{encoding:"utf-8",timeout:5e3}).trim();if(e&&/^\d+\.\d+/.test(e))return{full:e,short:ze(e)}}catch{l.getInstance().debug(`Failed to read version from ${t}`)}return null}function mt(){let d=["antigravity-ide","Antigravity IDE","antigravity","Antigravity"];for(let t of d)try{let e=t.includes(" ")?`"${t}"`:t,n=(0,he.execSync)(`${e} --version 2>/dev/null`,{encoding:"utf-8",timeout:5e3}).trim(),o=n.match(/(\d+\.\d+\.\d+)/);if(o)return{full:n,short:o[1]}}catch{}return null}function ze(d){let t=d.match(/(\d+\.\d+\.\d+)/);return t?t[1]:d}var fe=class{constructor(t){this.context=t}async injectAccountState(t,e,n){if(this.checkAntigravityVersion()==="unsupported"){let a=v.getInstance();return j.window.showErrorMessage(a.t("stateDb.outdatedAntigravity",{minVersion:Se}),{modal:!0}),"error"}let r=te.getVscdbPath();if(!S.existsSync(r)){let a=v.getInstance();return l.getInstance().error(`State database not found at ${r}`),j.window.showErrorMessage(a.t("stateDb.dbNotFound")),"error"}try{this.performRollingBackup(r),n&&this.writeDeviceProfileToStorageJson(n);let a=this.shouldEnableGcpTos(t.email),i=V.createUnifiedOAuthToken(e.accessToken,e.refreshToken,e.expiresAt,a,void 0,t.email),s=V.createMinimalUserStatusPayload(t.email),u=V.createUnifiedStateEntry("userStatusSentinelKey",s),c=t.projectId?V.createUnifiedStateEntry("enterpriseGcpProjectId",V.createStringValuePayload(t.projectId)):void 0,g=[{key:M.OAUTH_TOKEN,value:i},{key:M.USER_STATUS,value:u},{key:M.ONBOARDING,value:"true"},{key:M.LEGACY,value:null}];if(c&&g.push({key:M.ENTERPRISE_PREFS,value:c}),n){g.push({key:M.TELEMETRY_SERVICE_MACHINE_ID,value:n.macMachineId}),g.push({key:M.STORAGE_SERVICE_MACHINE_ID,value:n.devDeviceId}),g.push({key:M.TELEMETRY_FIRST_SESSION_DATE,value:n.firstSessionDate});let h=new Date().toUTCString();g.push({key:M.TELEMETRY_CURRENT_SESSION_DATE,value:h}),g.push({key:M.TELEMETRY_LAST_SESSION_DATE,value:h})}return await this.triggerWorkerAndClose(t.email,r,g)?"success":"cancelled"}catch(a){let i=v.getInstance();return l.getInstance().error("Failed to inject state into state.vscdb",a),j.window.showErrorMessage(i.t("stateDb.injectionFailed",{error:a.message})),"error"}}async triggerWorkerAndClose(t,e,n){let o=v.getInstance(),r=o.t("switchPrompt.actionYes"),a=o.t("switchPrompt.actionNo");if(await j.window.showInformationMessage(o.t("switchPrompt.title",{email:t}),{modal:!0,detail:o.t("stateDb.reloadPrompt")},r)!==r)return l.getInstance().info("User cancelled account switch."),!1;try{let f=j.workspace.getConfiguration("files");await j.workspace.saveAll(f.get("autoSave")==="off")}catch{}let s=this.findAntigravityExe(),u=process.execPath,c=__dirname,g=O.join(c,".inject-payload.json"),p=O.join(c,".inject-worker.js"),h=[];s&&h.push(s),u&&!h.includes(u)&&h.push(u),S.writeFileSync(g,JSON.stringify({dbPath:e,rows:n,exeCandidates:h},null,2),"utf-8"),S.writeFileSync(p,this.getWorkerScript(),"utf-8"),l.getInstance().info(`Spawning inject-worker. Payload: ${g}, candidates: ${h.join(", ")}`);let w={...process.env,ELECTRON_RUN_AS_NODE:"1"},k=(0,He.spawn)(process.execPath,[p,g],{detached:!0,stdio:"ignore",windowsHide:!0,cwd:c,env:w});return k.unref(),l.getInstance().info(`Worker spawned (PID ${k.pid}). Closing window...`),j.commands.executeCommand("workbench.action.closeWindow"),!0}getWorkerScript(){return`
const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');

const LOG_PATH = process.argv[2] + '.worker.log';
function log(msg) {
  const line = new Date().toISOString() + ' ' + msg;
  try { fs.appendFileSync(LOG_PATH, line + '\\n'); } catch {}
}

const payloadPath = process.argv[2];
if (!payloadPath || !fs.existsSync(payloadPath)) {
  log('No payload file found at: ' + process.argv[2]);
  process.exit(1);
}

const payload = JSON.parse(fs.readFileSync(payloadPath, 'utf-8'));
const { dbPath, rows, exeCandidates } = payload;
const ownPid = process.pid;

log('Worker started. Own PID: ' + ownPid);
log('DB Path: ' + dbPath);
log('Exe candidates: ' + JSON.stringify(exeCandidates));
log('ELECTRON_RUN_AS_NODE: ' + process.env.ELECTRON_RUN_AS_NODE);

// \u2500\u2500 Helper: check if any Antigravity.exe processes are running (excluding self) \u2500\u2500
function getOtherAntigravityPids() {
  try {
    const out = execSync('tasklist /FI "IMAGENAME eq Antigravity.exe" /FO CSV /NH', {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const out2 = execSync('tasklist /FI "IMAGENAME eq Antigravity IDE.exe" /FO CSV /NH', {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const combinedOut = out + '\\n' + out2;

    const pids = [];
    for (const line of combinedOut.split('\\n')) {
      const match = line.match(/"Antigravity(?: IDE)?\\.exe","(\\d+)"/i);
      if (match) {
        const pid = parseInt(match[1], 10);
        if (pid !== ownPid) pids.push(pid);
      }
    }
    return [...new Set(pids)];
  } catch {
    return [];
  }
}

// \u2500\u2500 Wait for all Antigravity processes to exit \u2500\u2500
async function waitForAntigravityExit(timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const pids = getOtherAntigravityPids();
    if (pids.length === 0) {
      log('All Antigravity processes have exited.');
      return true;
    }
    log('Waiting... remaining PIDs: ' + pids.join(', '));
    await new Promise(r => setTimeout(r, 500));
  }
  log('Timeout waiting for Antigravity to exit.');
  return false;
}

// \u2500\u2500 Force-kill specific PIDs (by PID number, NOT by image name) \u2500\u2500
// This is safe because we only kill PIDs we know are lingering Antigravity
// processes, never our own worker PID.
function forceKillRemainingPids() {
  const pids = getOtherAntigravityPids();
  if (pids.length === 0) return;
  log('Force-killing remaining PIDs: ' + pids.join(', '));
  for (const pid of pids) {
    try {
      execSync('taskkill /F /PID ' + pid, { stdio: 'ignore', windowsHide: true });
      log('  Killed PID ' + pid);
    } catch (e) {
      log('  Failed to kill PID ' + pid + ': ' + String(e));
    }
  }
  // Verify all gone
  const remaining = getOtherAntigravityPids();
  if (remaining.length > 0) {
    log('WARNING: Some PIDs survived force-kill: ' + remaining.join(', '));
  } else {
    log('All lingering processes killed successfully.');
  }
}

// \u2500\u2500 Find best exe path to relaunch \u2500\u2500
function findRelaunchExe() {
  // Try payload candidates first
  if (exeCandidates && Array.isArray(exeCandidates)) {
    for (const candidate of exeCandidates) {
      if (candidate && fs.existsSync(candidate)) {
        log('Found relaunch exe from candidates: ' + candidate);
        return candidate;
      }
    }
  }

  // Fallback: scan common installation paths on Windows
  const localAppData = process.env.LOCALAPPDATA || '';
  const programFiles = process.env.PROGRAMFILES || '';
  const fallbacks = [
    path.join(localAppData, 'Programs', 'Antigravity IDE', 'Antigravity IDE.exe'),
    path.join(programFiles, 'Antigravity IDE', 'Antigravity IDE.exe'),
    path.join(localAppData, 'Programs', 'Antigravity IDE', 'Antigravity.exe'),
    path.join(programFiles, 'Antigravity IDE', 'Antigravity.exe'),
    path.join(localAppData, 'Programs', 'Antigravity', 'Antigravity.exe'),
    path.join(programFiles, 'Antigravity', 'Antigravity.exe'),
  ];
  for (const p of fallbacks) {
    if (p && fs.existsSync(p)) {
      log('Found relaunch exe from fallback: ' + p);
      return p;
    }
  }

  log('No relaunch exe found in any candidate or fallback path.');
  return null;
}

async function inject() {
  // Phase 1: Wait up to 5s for Antigravity to flush and gracefully exit
  // (The log showed most processes exit within ~2 seconds)
  const exited = await waitForAntigravityExit(5000);

  if (!exited) {
    // Phase 2: Force-kill any lingering processes by their specific PIDs
    // (NOT by image name \u2014 that would kill our worker too!)
    // These are typically GPU helper or utility processes that hold the
    // single-instance lock and prevent relaunch.
    log('Graceful exit incomplete. Force-killing remaining processes...');
    forceKillRemainingPids();
  }

  // Phase 3: Safety margin for OS to release file locks
  await new Promise(r => setTimeout(r, 1500));

  log('Loading sql.js...');
  let initSqlJs;
  try {
    initSqlJs = require('sql.js');
  } catch {
    try {
      initSqlJs = require(path.join(__dirname, '..', 'node_modules', 'sql.js'));
    } catch {
      initSqlJs = require(path.join(__dirname, '..', '..', 'node_modules', 'sql.js'));
    }
  }

  log('Opening database: ' + dbPath);
  const SQL = await initSqlJs();
  const buf = fs.readFileSync(dbPath);
  const db = new SQL.Database(buf);

  try {
    for (const { key, value } of rows) {
      if (value === null) {
        db.run('DELETE FROM ItemTable WHERE key = ?', [key]);
        log('  DELETED: ' + key);
      } else {
        db.run('INSERT OR REPLACE INTO ItemTable (key, value) VALUES (?, ?)', [key, value]);
        log('  INJECTED: ' + key + ' (' + value.length + ' chars)');
      }
    }
    const out = db.export();
    fs.writeFileSync(dbPath, Buffer.from(out));
    log('Database saved.');
  } finally {
    db.close();
  }

  // Cleanup payload file
  try { fs.unlinkSync(payloadPath); } catch {}

  // \u2500\u2500 Relaunch Antigravity \u2500\u2500
  const relaunchExe = findRelaunchExe();
  if (relaunchExe) {
    log('Relaunching Antigravity: ' + relaunchExe);

    // Write a .bat file that explicitly clears ELECTRON_RUN_AS_NODE then launches.
    // This is deterministic \u2014 unlike Node env options, a .bat controls its own env.
    const batPath = path.join(path.dirname(payloadPath), '.relaunch-antigravity.bat');
    const batLines = ['@echo off', 'set ELECTRON_RUN_AS_NODE=', 'start "" "' + relaunchExe + '"', 'del "%~f0"'];
    fs.writeFileSync(batPath, batLines.join(String.fromCharCode(13, 10)) + String.fromCharCode(13, 10), 'utf-8');
    log('Wrote relaunch .bat to: ' + batPath);

    try {
      const child = spawn('cmd.exe', ['/c', batPath], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      });
      child.unref();
      log('Relaunch .bat spawned, PID: ' + child.pid);
    } catch (batErr) {
      log('Relaunch .bat failed: ' + String(batErr));
      try {
        execSync(
          'powershell -NoProfile -Command "Remove-Item Env:ELECTRON_RUN_AS_NODE -EA SilentlyContinue; Start-Process ' + relaunchExe + '"',
          { stdio: 'ignore', windowsHide: true }
        );
        log('Relaunch via PowerShell succeeded.');
      } catch (psErr) {
        log('ALL relaunch methods failed: ' + String(psErr));
      }
    }
  } else {
    log('ERROR: Antigravity exe not found, cannot relaunch.');
  }

  log('Worker finished successfully.');
  await new Promise(r => setTimeout(r, 3000));
}

inject().catch((err) => {
  log('FATAL: ' + String(err));
  process.exit(1);
});
`}findAntigravityExe(){if(process.platform==="win32")return[O.join(process.env.LOCALAPPDATA||"","Programs","Antigravity IDE","Antigravity IDE.exe"),O.join(process.env.PROGRAMFILES||"","Antigravity IDE","Antigravity IDE.exe"),O.join(process.env.LOCALAPPDATA||"","Programs","Antigravity IDE","Antigravity.exe"),O.join(process.env.PROGRAMFILES||"","Antigravity IDE","Antigravity.exe"),O.join(process.env.LOCALAPPDATA||"","Programs","Antigravity","Antigravity.exe"),O.join(process.env.PROGRAMFILES||"","Antigravity","Antigravity.exe")].find(e=>S.existsSync(e))}async readCurrentEmailFromDb(){let t=te.getVscdbPath();if(!S.existsSync(t))return l.getInstance().info("state.vscdb not found, cannot detect active account."),null;try{let n=await require("sql.js")(),o=S.readFileSync(t),r=new n.Database(o);try{let a=r.prepare("SELECT value FROM ItemTable WHERE key = $key");if(a.bind({$key:M.USER_STATUS}),!a.step())return a.free(),l.getInstance().info("No userStatus entry found in state.vscdb."),null;let i=a.get();a.free();let s=i[0];if(!s)return null;let u=this.extractEmailFromUserStatus(s);return u&&l.getInstance().info(`Detected active Antigravity account: ${u}`),u}finally{r.close()}}catch(e){throw l.getInstance().error("Failed to read active account from state.vscdb",e),e}}extractEmailFromUserStatus(t){try{let e=Buffer.from(t,"base64"),n=this.extractField(e,1);if(!n)return null;let o=this.extractField(n,2);if(!o)return null;let r=this.extractStringField(o,1);if(!r)return null;let a=Buffer.from(r,"base64"),i=this.extractStringField(a,3),s=this.extractStringField(a,7);return i||s||null}catch(e){return l.getInstance().error("Failed to parse userStatus protobuf",e),null}}extractField(t,e){let n=0;for(;n<t.length;){let{value:o,bytesRead:r}=this.readVarint(t,n);n+=r;let a=o&7,i=o>>3;if(a===2){let{value:s,bytesRead:u}=this.readVarint(t,n);if(n+=u,i===e)return t.slice(n,n+s);n+=s}else if(a===0){let{bytesRead:s}=this.readVarint(t,n);n+=s}else break}return null}extractStringField(t,e){let n=this.extractField(t,e);return n?n.toString("utf-8"):null}readVarint(t,e){let n=0,o=0,r=0;for(;e<t.length;){let a=t[e];if(n|=(a&127)<<o,e++,r++,!(a&128))break;o+=7}return{value:n,bytesRead:r}}checkAntigravityVersion(){let t=je();return t?(l.getInstance().info(`Detected Antigravity version: ${t.short}`),Ke(t)?"supported":"unsupported"):(l.getInstance().warn("Could not detect Antigravity version."),"unknown")}writeDeviceProfileToStorageJson(t){let e=te.getStorageJsonPath();try{let n={};if(S.existsSync(e))try{n=JSON.parse(S.readFileSync(e,"utf-8"))}catch{n={}}else{let o=O.dirname(e);S.existsSync(o)||S.mkdirSync(o,{recursive:!0})}n[Y.MACHINE_ID]=t.machineId,n[Y.MAC_MACHINE_ID]=t.macMachineId,n[Y.DEV_DEVICE_ID]=t.devDeviceId,n[Y.SQM_ID]=t.sqmId,n[Y.SERVICE_MACHINE_ID]=t.devDeviceId,S.writeFileSync(e,JSON.stringify(n,null,2),"utf-8"),l.getInstance().info("Device profile written to storage.json")}catch(n){l.getInstance().error(`Failed to write device profile: ${n.message}`,n)}}shouldEnableGcpTos(t){let e=t.toLowerCase();return!Ae.some(n=>e.endsWith(n))}performRollingBackup(t){try{for(let n=4;n>=1;n--){let o=`${t}.backup.${n}`,r=`${t}.backup.${n+1}`;S.existsSync(o)&&S.renameSync(o,r)}S.copyFileSync(t,`${t}.backup.1`)}catch(n){l.getInstance().error("Failed to create backup",n)}}};var E=A(require("vscode"));Ie();var ve=class d{constructor(t,e,n,o){this.authService=t;this.balanceService=e;this.accountRepo=n;this.stateDbService=o}_onAccountsChanged=new E.EventEmitter;onAccountsChanged=this._onAccountsChanged.event;emitAccountsChanged(){this._onAccountsChanged.fire()}_lastRefreshTime=0;static REFRESH_COOLDOWN_MS=3e4;_isRefreshing=!1;async addAccountWorkflow(){let t=v.getInstance();try{await E.window.withProgress({location:E.ProgressLocation.Notification,title:t.t("auth.signingIn"),cancellable:!1},async e=>{let{tokens:n,profile:o}=await this.authService.login();e.report({message:t.t("common.loading")});let r=await this.balanceService.getBalanceInfo(n.accessToken),a=Math.floor(Date.now()/1e3)+n.expiresIn;await this.accountRepo.saveAccount({email:o.email,name:o.name,avatarUrl:o.picture,projectId:r.projectId,accessToken:n.accessToken,refreshToken:n.refreshToken,expiresAt:a});let i=U.getInstance(),s=r.hasError?"error":"active",u=0;if(!r.hasError){let g=Object.values(r.balances);u=g.reduce((p,h)=>p+(typeof h=="number"?h:h?.value||0),0),g.length>0&&u<=0?s="depleted":u<=i.getLowCreditThreshold()&&(s="low_balance")}if(await this.accountRepo.updateAccount(o.email,{balances:r.balances,plan:r.plan,status:s,lastRefreshedAt:new Date().toISOString()}),e.report({message:t.t("service.generatingDeviceProfile")}),!await this.accountRepo.getDeviceProfile(o.email)){let g=me();await this.accountRepo.storeDeviceProfile(o.email,g),l.getInstance().info(`Generated new device profile for ${o.email}`)}if(r.hasError)E.window.showWarningMessage(t.t("service.accountAddedErrorBalance",{email:o.email}));else{let g=Object.entries(r.balances).map(([p,h])=>`${p}: ${h}`).join(" | ");E.window.showInformationMessage(t.t("service.accountAddedSuccess",{email:o.email,balances:g}))}this._onAccountsChanged.fire()})}catch(e){l.getInstance().error("Add account workflow failed",e),E.window.showErrorMessage(t.t("service.accountAddError",{error:e.message}))}}async switchAccountWorkflow(t){let e=await this.accountRepo.getAccount(t);if(!e)return;let n=await this.accountRepo.getTokens(t);if(!n){let i=v.getInstance();E.window.showErrorMessage(i.t("service.missingLoginData",{email:t}));return}let o=Math.floor(Date.now()/1e3);if(n.expiresAt<o+300){l.getInstance().info(`Token for ${t} is expired or expiring soon. Refreshing before injection...`);try{let i=await this.authService.refreshAccessToken(n.refreshToken);n={accessToken:i.accessToken,refreshToken:i.refreshToken,expiresAt:o+i.expiresIn},await this.accountRepo.storeTokens(t,n),l.getInstance().info(`Token refreshed successfully for ${t}`)}catch(i){l.getInstance().error(`Failed to refresh token for ${t}`,i);let s=v.getInstance();E.window.showErrorMessage(s.t("service.sessionExpiredFailed",{email:t})),await this.accountRepo.updateAccount(t,{status:"token_expired"});return}}let r=await this.accountRepo.getDeviceProfile(t);if(!r)l.getInstance().info(`No device profile found for ${t}. Generating one now...`),r=me(),await this.accountRepo.storeDeviceProfile(t,r);else if(!r.firstSessionDate){let{generatePlausibleFirstSessionDate:i}=await Promise.resolve().then(()=>(Ie(),We));r.firstSessionDate=i(),await this.accountRepo.storeDeviceProfile(t,r),l.getInstance().info(`Migrated device profile for ${t}: added firstSessionDate.`)}let a=await this.stateDbService.injectAccountState(e,n,r);if(a==="success")this._onAccountsChanged.fire();else if(a==="error"){let i=v.getInstance();E.window.showErrorMessage(i.t("service.switchFailed",{email:t}))}}async getActiveAntigravityEmail(){try{return await this.stateDbService.readCurrentEmailFromDb()}catch(t){l.getInstance().error("Failed to read active account from Antigravity",t);return}}async refreshBalancesWorkflow(t=!0,e){if(this._isRefreshing){if(l.getInstance().info("Refresh already in progress, ignoring duplicate request."),t){let r=v.getInstance();E.window.showInformationMessage(r.t("service.refreshInProgress"))}return}let n=Date.now(),o=n-this._lastRefreshTime;if(o<d.REFRESH_COOLDOWN_MS){let r=Math.ceil((d.REFRESH_COOLDOWN_MS-o)/1e3);if(l.getInstance().info(`Refresh cooldown active. ${r}s remaining.`),t){let a=v.getInstance();E.window.showInformationMessage(a.t("service.refreshCooldown",{seconds:r}))}return}this._isRefreshing=!0,this._lastRefreshTime=n;try{let r=await this.accountRepo.getAllAccounts();if(r.length===0){this._isRefreshing=!1;return}if(e?.onlyEmails&&e.onlyEmails.length>0){let c=new Set(e.onlyEmails.map(g=>g.toLowerCase()));if(r=r.filter(g=>c.has(g.email.toLowerCase())),r.length===0){this._isRefreshing=!1;return}}if(e?.orderedEmails&&e.orderedEmails.length>0){let c=e.orderedEmails.map(g=>g.toLowerCase());r=[...r].sort((g,p)=>{let h=c.indexOf(g.email.toLowerCase()),y=c.indexOf(p.email.toLowerCase()),w=h===-1?c.length:h,k=y===-1?c.length:y;return w-k})}let a=0,i=U.getInstance(),s=0;for(let c of r){if(e?.signal?.aborted){l.getInstance().info("Refresh cancelled by user.");break}if(s>0){let w=Math.floor(Math.random()*3801)+200;if(l.getInstance().debug(`Anti-ban: Sleeping for ${w}ms before refreshing ${c.email}`),await new Promise(k=>{let f=setTimeout(k,w);e?.signal?.addEventListener("abort",()=>{clearTimeout(f),k(void 0)},{once:!0})}),e?.signal?.aborted){l.getInstance().info("Refresh cancelled during anti-ban delay.");break}}s++,e?.onAccountStart?.(c.email);let g=await this.accountRepo.getTokens(c.email);if(!g){e?.onAccountDone?.(c.email);continue}let p=Math.floor(Date.now()/1e3);if(g.expiresAt<p+300)try{let w=await this.authService.refreshAccessToken(g.refreshToken);g.accessToken=w.accessToken,g.expiresAt=p+w.expiresIn,await this.accountRepo.storeTokens(c.email,g)}catch{l.getInstance().warn(`Skipping balance fetch for ${c.email} due to expired token.`),await this.accountRepo.updateAccount(c.email,{status:"token_expired"}),e?.onAccountDone?.(c.email,void 0,"token_expired");continue}if(e?.signal?.aborted){l.getInstance().info("Refresh cancelled by user before API call.");break}let h=await this.balanceService.getBalanceInfo(g.accessToken),y=h.hasError?"error":"active";if(!h.hasError){let w=Object.values(h.balances),k=w.reduce((f,T)=>f+(typeof T=="number"?T:T?.value||0),0);w.length>0&&k<=0?y="depleted":k<=i.getLowCreditThreshold()&&(y="low_balance"),a++}await this.accountRepo.updateAccount(c.email,{balances:h.balances,plan:h.plan,status:y,lastRefreshedAt:new Date().toISOString()}),e?.onAccountDone?.(c.email,h.balances,y)}if(!!e?.signal?.aborted){if(t){let c=v.getInstance();E.window.showInformationMessage(c.t("accounts.refreshCancelled"))}}else if(t&&a>0){let c=v.getInstance();E.window.showInformationMessage(c.t("notifications.refreshComplete"))}await this.accountRepo.setBalancesLastRefreshed(Date.now()),e?.onComplete?.(),this._onAccountsChanged.fire()}finally{this._isRefreshing=!1}}async refreshSingleAccountBalance(t,e){if(!await this.accountRepo.getAccount(t))return;e?.onStart?.(t);let o=await this.accountRepo.getTokens(t);if(!o){e?.onDone?.(t);return}let r=Math.floor(Date.now()/1e3);if(o.expiresAt<r+300)try{let u=await this.authService.refreshAccessToken(o.refreshToken);o.accessToken=u.accessToken,o.expiresAt=r+u.expiresIn,await this.accountRepo.storeTokens(t,o)}catch{l.getInstance().warn(`Skipping balance fetch for ${t}: expired token.`),await this.accountRepo.updateAccount(t,{status:"token_expired"}),e?.onDone?.(t,void 0,"token_expired");return}let a=U.getInstance(),i=await this.balanceService.getBalanceInfo(o.accessToken),s=i.hasError?"error":"active";if(!i.hasError){let u=Object.values(i.balances),c=u.reduce((g,p)=>g+(typeof p=="number"?p:p?.value||0),0);u.length>0&&c<=0?s="depleted":c<=a.getLowCreditThreshold()&&(s="low_balance")}await this.accountRepo.updateAccount(t,{balances:i.balances,plan:i.plan,status:s,lastRefreshedAt:new Date().toISOString()}),e?.onDone?.(t,i.balances,s),await this.accountRepo.setBalancesLastRefreshed(Date.now())}async reAuthenticateWorkflow(t){let e=v.getInstance();try{await E.window.withProgress({location:E.ProgressLocation.Notification,title:e.t("auth.reAuthenticating",{email:t}),cancellable:!1},async n=>{let{tokens:o,profile:r}=await this.authService.login();if(r.email.toLowerCase()!==t.toLowerCase())throw new Error(e.t("service.reAuthEmailMismatch",{expected:t,actual:r.email}));n.report({message:e.t("common.loading")});let a=Math.floor(Date.now()/1e3)+o.expiresIn;await this.accountRepo.storeTokens(t,{accessToken:o.accessToken,refreshToken:o.refreshToken,expiresAt:a}),r.picture&&await this.accountRepo.updateAccount(t,{avatarUrl:r.picture}),await this.accountRepo.updateAccount(t,{status:"active"}),l.getInstance().info(`Successfully re-authenticated ${t}`),E.window.showInformationMessage(e.t("service.reAuthSuccess",{email:t})),this._onAccountsChanged.fire(),this.refreshBalancesWorkflow(!1).catch(()=>{})})}catch(n){l.getInstance().error(`Re-authentication failed for ${t}`,n),E.window.showErrorMessage(e.t("service.reAuthFailed",{email:t,error:n.message}))}}async removeAccountWorkflow(t){let e=v.getInstance(),n=e.t("common.delete");await E.window.showWarningMessage(e.t("accounts.confirmDelete")+` (${t})`,{modal:!0,detail:e.t("accounts.deleteWarning")},n)===n&&(await this.accountRepo.removeAccount(t),E.window.showInformationMessage(e.t("service.accountRemoved",{email:t})),this._onAccountsChanged.fire())}};var X=A(require("vscode"));var we=class{constructor(t,e){this.accountRepo=t;this.accountService=e;this.statusBarItem=X.window.createStatusBarItem(X.StatusBarAlignment.Right,100),this.statusBarItem.command="ag-multi.switchAccount",this.update()}statusBarItem;async update(){let t=await this.accountService.getActiveAntigravityEmail(),e=v.getInstance();if(t===void 0)return;if(!t){this.statusBarItem.text=`$(account) ${e.t("statusBar.noAccount")}`,this.statusBarItem.tooltip=e.t("statusBar.tooltip"),this.statusBarItem.backgroundColor=void 0,this.statusBarItem.show();return}let n=await this.accountRepo.getAccount(t)||(await this.accountRepo.getAllAccounts()).find(u=>u.email.toLowerCase()===t.toLowerCase())||null;if(!n){this.statusBarItem.hide();return}let o=n.alias||n.email.split("@")[0],{models:r,credits:a}=this.filterBalances(n.balances),i="?";(r.length>0||a.length>0)&&(i=[...a.map(c=>c.value),...r.map(c=>c.value)].map(c=>c.toLocaleString()).join("/")),this.statusBarItem.text=`$(hubot) ${o} | \u{1F4B0} ${i}`;let s="No balance data";if(r.length>0||a.length>0){let u=[];for(let c of a)u.push(`\u{1F4B3} ${c.key}: ${c.value.toLocaleString()}`);for(let c of r){let g=c.resetTime?` (reset: ${new Date(c.resetTime).toLocaleDateString()})`:"";u.push(`\u{1F916} ${c.key}: ${c.value}%${g}`)}s=u.join(`
`)}this.statusBarItem.tooltip=`${n.email}
${s}

${e.t("statusBar.tooltip")}`,n.status==="depleted"||n.status==="error"||n.status==="token_expired"?this.statusBarItem.backgroundColor=new X.ThemeColor("statusBarItem.errorBackground"):n.status==="low_balance"?this.statusBarItem.backgroundColor=new X.ThemeColor("statusBarItem.warningBackground"):this.statusBarItem.backgroundColor=void 0,this.statusBarItem.show()}filterBalances(t){if(!t||Object.keys(t).length===0)return{models:[],credits:[]};let e=[],n=[];for(let[u,c]of Object.entries(t)){if(!u)continue;let g=u.toLowerCase();if(typeof c=="object"&&c!==null&&"value"in c)n.push({key:u,lowerKey:g,value:c.value,resetTime:c.resetTime});else{let p=typeof c=="number"?c:Number(c);e.push({key:u,value:p})}}let r=n.filter(u=>!u.lowerKey.startsWith("chat")&&!u.lowerKey.startsWith("tap")&&!u.lowerKey.startsWith("tab")).filter(u=>!u.lowerKey.includes("gemini-2.5")),a=new Map;for(let u of r){let c=u.lowerKey.replace(/-(?:low|high)$/,"");a.has(c)||a.set(c,{key:c,value:u.value,resetTime:u.resetTime})}let i=new Map;for(let[u,c]of a)u.match(/[-_\s]?lite$/i)||i.set(u,c);let s=Array.from(i.values());return s.sort((u,c)=>{let g=u.value<20,p=c.value<20;return g&&!p?1:!g&&p?-1:u.value!==c.value?c.value-u.value:0}),{models:s,credits:e}}dispose(){this.statusBarItem.dispose()}};var m=A(require("vscode")),Ye=A(require("path")),Je=A(require("os"));var D=A(require("crypto")),Ge=A(require("vscode")),re=class{static ALGORITHM="aes-256-gcm";static SALT="antigravity_hub_secure_salt_v1";static ITERATIONS=1e5;static KEY_LENGTH=32;static getEncryptionKey(){let t=Ge.env.machineId;return D.pbkdf2Sync(t,this.SALT,this.ITERATIONS,this.KEY_LENGTH,"sha256")}static encrypt(t){let e=D.randomBytes(12),n=this.getEncryptionKey(),o=D.createCipheriv(this.ALGORITHM,n,e),r=o.update(t,"utf8","hex");r+=o.final("hex");let a=o.getAuthTag().toString("hex");return`${e.toString("hex")}:${a}:${r}`}static decrypt(t){let e=t.split(":");if(e.length!==3)throw new Error("Invalid encrypted data format. Expected iv:authTag:data");let n=Buffer.from(e[0],"hex"),o=Buffer.from(e[1],"hex"),r=e[2],a=this.getEncryptionKey(),i=D.createDecipheriv(this.ALGORITHM,a,n);i.setAuthTag(o);let s=i.update(r,"hex","utf8");return s+=i.final("utf8"),s}static deriveKeyFromPassword(t,e){return D.pbkdf2Sync(t,e,this.ITERATIONS,this.KEY_LENGTH,"sha512")}static encryptWithPassword(t,e){let n=D.randomBytes(32),o=D.randomBytes(12),r=this.deriveKeyFromPassword(e,n),a=D.createCipheriv(this.ALGORITHM,r,o),i=a.update(t,"utf8","hex");i+=a.final("hex");let s=a.getAuthTag().toString("hex");return`${n.toString("hex")}:${o.toString("hex")}:${s}:${i}`}static decryptWithPassword(t,e){let n=t.split(":");if(n.length!==4)throw new Error("Invalid encrypted backup format.");let o=Buffer.from(n[0],"hex"),r=Buffer.from(n[1],"hex"),a=Buffer.from(n[2],"hex"),i=n[3],s=this.deriveKeyFromPassword(e,o),u=D.createDecipheriv(this.ALGORITHM,s,r);u.setAuthTag(a);let c=u.update(i,"hex","utf8");return c+=u.final("utf8"),c}};var ae=class{constructor(t,e,n){this.extensionUri=t;this.accountRepo=e;this.accountService=n;this.accountService.onAccountsChanged(()=>{this.detectAndPinActiveAccount().then(()=>this.refresh())})}static viewType="ag-multi.accountsView";_view;_pinnedActiveEmail=null;_searchQuery="";_refreshAbortController=null;resolveWebviewView(t,e,n){let o=v.getInstance();if(this._view=t,t.webview.options={enableScripts:!0,localResourceRoots:[this.extensionUri]},t.webview.onDidReceiveMessage(async r=>{switch(r.command){case"addAccount":m.commands.executeCommand("ag-multi.addAccount");break;case"switchAccount":r.email&&(await m.window.showWarningMessage(o.t("accounts.confirmSwitch",{email:r.email}),{modal:!0},o.t("common.yes"))===o.t("common.yes")?await this.accountService.switchAccountWorkflow(r.email):this._view?.webview.postMessage({command:"accountSwitchCancelled",email:r.email}));break;case"deleteAccount":r.email&&await this.accountService.removeAccountWorkflow(r.email);break;case"reAuthenticate":r.email&&await this.accountService.reAuthenticateWorkflow(r.email);break;case"refreshAccounts":if(r.filteredEmails&&r.filteredEmails.length===0)break;await this.handleProgressiveRefresh(!0,r.filteredEmails||void 0);break;case"searchChanged":this._searchQuery=r.query||"";break;case"cancelRefresh":this._refreshAbortController&&(this._refreshAbortController.abort(),this._refreshAbortController=null,l.getInstance().info("Refresh abort signal sent by user."));break;case"switchModel":r.email&&r.modelKey&&(await this.accountRepo.setPreferredModel(r.modelKey),this._view?.webview.postMessage({command:"modelSwitched",email:r.email,modelKey:r.modelKey}),this.refresh());break;case"exportAccounts":await this.handleExport();break;case"importAccounts":await this.handleImport();break;case"saveSettings":r.preferredModel!==void 0&&await this.accountRepo.setPreferredModel(r.preferredModel),r.autoRefreshEnabled!==void 0&&await m.workspace.getConfiguration("agMulti").update("autoRefreshEnabled",r.autoRefreshEnabled,m.ConfigurationTarget.Global),r.refreshIntervalMinutes!==void 0&&await m.workspace.getConfiguration("agMulti").update("refreshIntervalMinutes",r.refreshIntervalMinutes,m.ConfigurationTarget.Global),r.language!==void 0?m.workspace.getConfiguration("agMulti").get("language")!==r.language?(await m.workspace.getConfiguration("agMulti").update("language",r.language,m.ConfigurationTarget.Global),setTimeout(()=>{this.refresh()},150)):this.refresh():this.refresh();break}}),!this.isAntigravityEditor()){this.refresh();return}this.detectAndPinActiveAccount().then(()=>this.refresh()).then(async()=>{if((await this.accountRepo.getAllAccounts()).length===0)return;let a=U.getInstance();if(a.isAutoRefreshEnabled()){let i=await this.accountRepo.getBalancesLastRefreshed(),s=Date.now(),u=a.getRefreshIntervalMinutes()*60*1e3;s-i>u&&await this.handleProgressiveRefresh(!0)}else await this.handleActiveAccountRefresh()})}isAntigravityEditor(){return m.env.appName.toLowerCase().includes("antigravity")}async refresh(){this._view&&(this._view.webview.html=await this._getHtmlForWebview(this._view.webview))}async detectAndPinActiveAccount(){let t=await this.accountRepo.getAllAccounts();if(t.length===0){this._pinnedActiveEmail=null;return}let e=await this.accountService.getActiveAntigravityEmail();if(e===void 0){l.getInstance().info("Failed to read active email, preserving current pin.");return}if(!e){this._pinnedActiveEmail=null;return}let n=e.toLowerCase();t.some(r=>r.email.toLowerCase()===n)?(this._pinnedActiveEmail=n,l.getInstance().info(`Pinned active account: ${e}`)):(this._pinnedActiveEmail=null,l.getInstance().info(`Active Antigravity email "${e}" does not match any stored account.`))}async handleProgressiveRefresh(t=!0,e){await this.detectAndPinActiveAccount(),await this.refresh();let n=await this.getDisplayOrderEmails();if(e&&e.length>0){let i=new Set(e.map(s=>s.toLowerCase()));n=n.filter(s=>i.has(s.toLowerCase()))}let o=n.length,r=0;this._refreshAbortController=new AbortController;let a=this._refreshAbortController.signal;this._view?.webview.postMessage({command:"refreshStarted",totalAccounts:o});try{await this.accountService.refreshBalancesWorkflow(t,{signal:a,orderedEmails:n,onlyEmails:e,onAccountStart:i=>{r++,this._view?.webview.postMessage({command:"accountRefreshStart",email:i,currentIndex:r,totalAccounts:o})},onAccountDone:(i,s,u)=>{this._view?.webview.postMessage({command:"accountRefreshDone",email:i,balances:s,status:u})},onComplete:()=>{this.refresh()}})}finally{this._refreshAbortController=null;let i=!!a.aborted;this._view?.webview.postMessage({command:"refreshFinished",wasCancelled:i})}}async handleActiveAccountRefresh(){if(!this._pinnedActiveEmail)return;let e=(await this.accountRepo.getAllAccounts()).find(o=>o.email.toLowerCase()===this._pinnedActiveEmail);if(!e)return;let n=5*60*1e3;if(e.lastRefreshedAt){let o=new Date(e.lastRefreshedAt).getTime();if(Date.now()-o<=n)return}this._view?.webview.postMessage({command:"refreshStarted",totalAccounts:1}),await this.accountService.refreshSingleAccountBalance(e.email,{onStart:o=>{this._view?.webview.postMessage({command:"accountRefreshStart",email:o,currentIndex:1,totalAccounts:1})},onDone:(o,r,a)=>{this._view?.webview.postMessage({command:"accountRefreshDone",email:o,balances:r,status:a})}}),this._view?.webview.postMessage({command:"refreshFinished",wasCancelled:!1}),await this.refresh()}async getDisplayOrderEmails(){let t=await this.accountRepo.getAccountSummaries(),e=this._pinnedActiveEmail;t.forEach(r=>{r.isActive=e!==null&&r.email.toLowerCase()===e});let o=await this.accountRepo.getPreferredModel()||"";return t.sort((r,a)=>{if(r.isActive&&!a.isActive)return-1;if(!r.isActive&&a.isActive)return 1;if(o){let i=this.getModelBalanceValue(r.balances,o);return this.getModelBalanceValue(a.balances,o)-i}return 0}),t.map(r=>r.email)}async handleExport(){let t=l.getInstance(),e=v.getInstance();try{let n=await this.accountRepo.getAllAccounts();if(n.length===0){m.window.showWarningMessage(e.t("accounts.noExportAccounts"));return}let o=await m.window.showInputBox({prompt:e.t("accounts.exportPasswordPrompt"),password:!0,placeHolder:e.t("accounts.exportPasswordPlaceholder"),validateInput:w=>{if(!w||w.length<6)return e.t("accounts.passwordTooShort")}});if(!o)return;if(await m.window.showInputBox({prompt:e.t("accounts.exportPasswordConfirm"),password:!0,placeHolder:e.t("accounts.exportPasswordPlaceholder")})!==o){m.window.showErrorMessage(e.t("accounts.passwordMismatch"));return}this._view?.webview.postMessage({command:"showLoading",text:e.t("accounts.preparingExport")});let a=[];for(let w of n){let k=await this.accountRepo.getTokens(w.email),f=await this.accountRepo.getDeviceProfile(w.email);if(!k){t.info(`Skipping export for ${w.email}: no tokens found.`);continue}a.push({email:w.email,account:w,tokens:k,deviceProfile:f})}if(a.length===0){this._view?.webview.postMessage({command:"hideLoading"}),m.window.showWarningMessage(e.t("accounts.noValidExportData"));return}let i={_format:"ag-multi-backup",_version:2,exportedAt:new Date().toISOString(),accounts:a},s=JSON.stringify(i),c={_format:"ag-multi-backup",_version:2,encrypted:re.encryptWithPassword(s,o)},g=m.workspace.workspaceFolders?.[0]?.uri,p=g?m.Uri.joinPath(g,"ag-multi-backup.json"):m.Uri.file(Ye.join(Je.homedir(),"Desktop","ag-multi-backup.json")),h=await m.window.showSaveDialog({defaultUri:p,filters:{"JSON Files":["json"]},title:e.t("accounts.saveBackup")});if(this._view?.webview.postMessage({command:"hideLoading"}),!h)return;require("fs").writeFileSync(h.fsPath,JSON.stringify(c),"utf-8"),t.info(`Exported ${a.length} accounts (encrypted) to ${h.fsPath}`),m.window.showInformationMessage(e.t("accounts.exportSuccess",{count:a.length}))}catch(n){this._view?.webview.postMessage({command:"hideLoading"}),t.error("Export failed",n),m.window.showErrorMessage(e.t("accounts.exportFailed",{error:n.message}))}}async handleImport(){let t=l.getInstance(),e=v.getInstance();try{let n=await m.window.showOpenDialog({canSelectMany:!1,filters:{"JSON Files":["json"]},title:e.t("accounts.selectBackup")});if(!n||n.length===0)return;this._view?.webview.postMessage({command:"showLoading",text:e.t("accounts.verifyingFile")});let r=require("fs").readFileSync(n[0].fsPath,"utf-8"),a;try{let p=JSON.parse(r);if(p._format==="ag-multi-backup"&&p._version===2&&p.encrypted){let h=await m.window.showInputBox({prompt:e.t("accounts.importPasswordPrompt"),password:!0,placeHolder:e.t("accounts.importPasswordPlaceholder")});if(!h){this._view?.webview.postMessage({command:"hideLoading"});return}try{let y=re.decryptWithPassword(p.encrypted,h);a=JSON.parse(y)}catch{this._view?.webview.postMessage({command:"hideLoading"}),m.window.showErrorMessage(e.t("accounts.wrongPassword"));return}}else if(p._format==="ag-multi-backup"&&p._version===1)m.window.showWarningMessage(e.t("accounts.legacyFormatWarning")),a=p,a._version=2;else if(p._format==="antigravity-hub-backup")if(p._version===2&&p.encrypted){let h=await m.window.showInputBox({prompt:e.t("accounts.importPasswordPrompt"),password:!0,placeHolder:e.t("accounts.importPasswordPlaceholder")});if(!h){this._view?.webview.postMessage({command:"hideLoading"});return}try{let y=re.decryptWithPassword(p.encrypted,h);a=JSON.parse(y)}catch{this._view?.webview.postMessage({command:"hideLoading"}),m.window.showErrorMessage(e.t("accounts.wrongPassword"));return}}else a=p;else throw new Error("Unknown format")}catch{try{let h=Buffer.from(r,"base64").toString("utf-8"),y=JSON.parse(h);if((y._format==="ag-multi-backup"||y._format==="antigravity-hub-backup")&&y._version===1)m.window.showWarningMessage(e.t("accounts.legacyFormatWarning")),a=y;else{this._view?.webview.postMessage({command:"hideLoading"}),m.window.showErrorMessage(e.t("accounts.invalidFile"));return}}catch{this._view?.webview.postMessage({command:"hideLoading"}),m.window.showErrorMessage(e.t("accounts.invalidFile"));return}}if(a._format!=="ag-multi-backup"&&a._format!=="antigravity-hub-backup"||!Array.isArray(a.accounts)||a.accounts.length===0){this._view?.webview.postMessage({command:"hideLoading"}),m.window.showErrorMessage(e.t("accounts.noBackupData"));return}for(let p of a.accounts)if(!p.email||!p.account||!p.tokens||!p.tokens.accessToken||!p.tokens.refreshToken){this._view?.webview.postMessage({command:"hideLoading"}),m.window.showErrorMessage(e.t("accounts.incompleteAccount",{email:p.email||e.t("webview.unspecified")}));return}this._view?.webview.postMessage({command:"showLoading",text:e.t("accounts.importingAccounts")});let i=await this.accountRepo.getAllAccounts(),s=new Set(i.map(p=>p.email)),u=0,c=0;for(let p of a.accounts){if(s.has(p.email)){t.info(`Import: Skipping ${p.email} (already exists).`),c++;continue}await this.accountRepo.saveAccount({email:p.account.email,name:p.account.name,avatarUrl:p.account.avatarUrl,projectId:p.account.projectId,accessToken:p.tokens.accessToken,refreshToken:p.tokens.refreshToken,expiresAt:p.tokens.expiresAt}),await this.accountRepo.updateAccount(p.email,{balances:p.account.balances||{},plan:p.account.plan,status:p.account.status,alias:p.account.alias,hasDeviceProfile:!!p.deviceProfile}),p.deviceProfile&&await this.accountRepo.storeDeviceProfile(p.email,p.deviceProfile),u++,t.info(`Import: Added ${p.email}.`)}this._view?.webview.postMessage({command:"hideLoading"});let g=e.t("accounts.importSuccess",{count:u});c>0&&(g+=e.t("accounts.importSkipped",{count:c})),m.window.showInformationMessage(g),this.accountService.emitAccountsChanged(),this.refresh(),u>0&&(t.info("Starting silent balance refresh for imported accounts..."),this.accountService.refreshBalancesWorkflow(!1).catch(()=>{}))}catch(n){this._view?.webview.postMessage({command:"hideLoading"}),t.error("Import failed",n),m.window.showErrorMessage(e.t("accounts.importFailed",{error:n.message}))}}async _getHtmlForWebview(t){let e=v.getInstance(),n=e.isRtl();if(!this.isAntigravityEditor()){let f=t.asWebviewUri(m.Uri.joinPath(this.extensionUri,"resources","icons","brand-logo.svg"));return`<!DOCTYPE html>
      <html lang="${e.getLocale()}" dir="${n?"rtl":"ltr"}">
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
        <img src="${f}" class="logo" alt="Antigravity">
        <div class="title">${e.t("webview.notAntigravityTitle")}</div>
        <div class="message">${e.t("webview.notAntigravityMessage")}</div>
        <a class="download-btn" href="https://antigravity.google/">
          ${e.t("webview.downloadAntigravity")}
        </a>
      </body>
      </html>`}let o=m.workspace.getConfiguration("agMulti").get("language","auto"),r=m.workspace.getConfiguration("agMulti").get("autoRefreshEnabled",!0),a=m.workspace.getConfiguration("agMulti").get("refreshIntervalMinutes",15),i=await this.accountRepo.getAccountSummaries(),s=t.asWebviewUri(m.Uri.joinPath(this.extensionUri,"resources","icons","brand-logo.svg")),u=t.asWebviewUri(m.Uri.joinPath(this.extensionUri,"resources","icons","only_logo.png")),c=this._pinnedActiveEmail;i.forEach(f=>{f.isActive=c!==null&&f.email.toLowerCase()===c});let g=[],p=i.find(f=>f.balances&&Object.keys(f.balances).length>0);p&&(g=this.extractFilteredModelKeys(p.balances));let h=await this.accountRepo.getPreferredModel();h===null&&g.length>0&&(h=this.findNewestClaudeKey(g)||"",await this.accountRepo.setPreferredModel(h));let y=h||"";i.sort((f,T)=>{if(f.isActive&&!T.isActive)return-1;if(!f.isActive&&T.isActive)return 1;if(y){let $=this.getModelBalanceValue(f.balances,y);return this.getModelBalanceValue(T.balances,y)-$}return 0});let w=f=>{if(!f)return e.t("webview.unspecified");let $=new Date(f).getTime()-Date.now();if($<=0)return e.t("webview.availableNow");let L=Math.floor($/(1e3*60*60)),oe=Math.floor($%(1e3*60*60)/(1e3*60));if(L>=24){let ie=Math.floor(L/24),Q=L%24;return Q===0?e.t("webview.renewsInDaysMins",{days:ie,mins:oe}):e.t("webview.renewsInDaysHoursMins",{days:ie,hours:Q,mins:oe})}return e.t("webview.renewsInHoursMins",{hours:L,mins:oe})},k=i.length>0?i.map(f=>{let T=[],$=[];if(f.balances){let x=[];for(let[b,R]of Object.entries(f.balances)){if(!b)continue;let q=b.toLowerCase(),G,ke;if(typeof R=="object"&&R!==null&&"value"in R)G=R.value,ke=R.resetTime;else{G=typeof R=="number"?R:Number(R),$.push({key:b,value:G});continue}x.push({key:b,lowerKey:q,value:G,resetTime:ke})}let W=x.filter(b=>!b.lowerKey.startsWith("chat")&&!b.lowerKey.startsWith("tap")&&!b.lowerKey.startsWith("tab")).filter(b=>!b.lowerKey.includes("gemini-2.5")),K=new Map;for(let b of W){let R=b.lowerKey.replace(/-(?:low|high)$/,"");K.has(R)||K.set(R,{key:R,value:b.value,resetTime:b.resetTime})}let F=new Map;for(let[b,R]of K)b.match(/[-_\s]?lite$/i)||F.set(b,R);for(let[,b]of F)T.push({key:b.key,value:b.value,resetTime:b.resetTime})}T.sort((x,N)=>{let W=x.value<20,K=N.value<20,F=x.resetTime?new Date(x.resetTime).getTime():0,b=N.resetTime?new Date(N.resetTime).getTime():0;return W&&!K?1:!W&&K?-1:W&&K?F&&b&&F!==b?F-b:x.value-N.value:x.value!==N.value?N.value-x.value:F&&b?F-b:0});let L=null;y&&(L=T.find(x=>x.key.toLowerCase()===y.toLowerCase())||null);let oe=$.length>0?'<div class="credits-container">'+$.map(x=>`
          <div class="credit-badge">
            <span class="credit-name">${x.key.replace(/_/g," ").toUpperCase()}</span>
            <span class="credit-value">${x.value.toLocaleString()}</span>
          </div>
        `).join("")+"</div>":"",ie=T.length>0?T.map(x=>{let N=x.key.endsWith("image"),W=x.key,K=N?'<span class="image-badge-icon" title="Image Model"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M1 2v12h14V2H1zm13 11H2V3h12v10zM5 5.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zM4 11l3-4 2 3 3-5 2 6H4z"/></svg></span>':"",F=w(x.resetTime),b=L&&x.key===L.key,R=b?`<span class="preferred-badge">${e.t("accounts.preferred",{defaultValue:"Preferred"})}</span>`:"",q="bg-high",G="";return x.value<20?(q="bg-low",G=` <span class="critical-alert" title="${e.t("webview.veryLowBalance")}"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l7 13H1L8 1zm0 3.2L2.6 13h10.8L8 4.2zM7 11h2v1H7v-1zm0-4h2v3H7V7z"/></svg></span>`):x.value<32?q="bg-low":x.value<60&&(q="bg-med"),`
            <div class="model-card ${b?"is-preferred":""}" data-model-key="${x.key}" onclick="selectModel(this, '${f.email}', '${x.key}')" style="cursor: pointer;" title="${e.t("webview.selectThisModel")}">
              <div class="model-header">
                <span class="model-name">${W}${K}${R}</span>
                <span class="model-reset">${F}</span>
              </div>
              <div class="progress-bar-container">
                <div class="progress-bar ${q}" style="width: ${x.value}%"></div>
              </div>
              <div class="model-percentage ${q}-text">${x.value}%${G}</div>
            </div>
            `}).join(""):`<div class="empty-models">${e.t("accounts.noAvailableModels")}</div>`,Q="",ye=`collapse-${f.email.replace(/[@.]/g,"-")}`;L?Q=`
         <div class="collapse-header unified-collapse" onclick="toggleModels(this, '${ye}')" title="${e.t("webview.showAvailableModels")}">
            <span class="collapse-title">${e.t("accounts.availableModels",{count:T.length})}</span>
            <div class="collapse-header-right">
               <span class="collapse-icon"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M7.976 10.072l4.357-4.357.62.618L8.285 11l-.309.309L7.667 11 3 6.333l.619-.618 4.357 4.357z"/></svg></span>
            </div>
         </div>
         `:Q=`
         <div class="collapse-header normal-collapse" onclick="toggleModels(this, '${ye}')" title="${e.t("webview.showAvailableModels")}">
            <span class="collapse-title">${e.t("accounts.availableModels",{count:T.length})}</span>
            <span class="collapse-icon"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M7.976 10.072l4.357-4.357.62.618L8.285 11l-.309.309L7.667 11 3 6.333l.619-.618 4.357 4.357z"/></svg></span>
         </div>
         `;let Z=f.status==="token_expired",Xe=f.isActive?`<div class="badge active-badge">${e.t("accounts.active")}</div>`:Z?`<div class="badge expired-badge">${e.t("accounts.expired")}</div>`:"",Qe=Z?`
        <div class="expired-banner">
          <span class="expired-banner-icon"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l7 13H1L8 1zm0 3.2L2.6 13h10.8L8 4.2zM7 11h2v1H7v-1zm0-4h2v3H7V7z"/></svg></span>
          <span class="expired-banner-text">${e.t("accounts.expiredBanner")}</span>
        </div>
      `:"",Ze=Z?Qe:`
          ${oe}
          
          <div class="models-section">
            ${Q}
            <div class="collapsible-wrapper" id="${ye}">
              <div class="collapsible-inner">
                <div class="models-container">
                  ${ie}
                </div>
              </div>
            </div>
          </div>
      `,be="";return Z?be=`
          <button class="btn btn-warning" onclick="sendMessage('reAuthenticate', '${f.email}')">${e.t("accounts.reAuthenticate")}</button>
          <button class="btn btn-danger" onclick="sendMessage('deleteAccount', '${f.email}')">${e.t("accounts.remove")}</button>
        `:be=`
          ${f.isActive?"":`<button class="btn btn-primary" onclick="handleSwitchAccount(this, '${f.email}')">${e.t("accounts.activate")}</button>`}
          <button class="btn btn-danger" onclick="sendMessage('deleteAccount', '${f.email}')">${e.t("accounts.remove")}</button>
        `,`
          <div class="account-card ${f.isActive?"active":""} ${Z?"expired":""}" data-email="${f.email}" data-name="${f.displayName}">
          <div class="card-header">
            <img class="avatar ${Z?"avatar-expired":""}" src="${f.avatarUrl||u}" alt="${f.displayName}" />
            <div class="user-info">
              <h4>${f.displayName}</h4>
              <p>${f.email}</p>
            </div>
            ${Xe}
          </div>
          
          ${Ze}

          <div class="card-actions">
            ${be}
          </div>
        </div>
      `}).join(""):`
      <div class="empty-state">
        <div class="empty-icon"><img src="${s}" width="64" height="64" style="opacity:0.6;"></div>
        <p>${e.t("accounts.noAccountsRegistered")}</p>
        <button class="btn btn-primary main-btn" onclick="sendMessage('addAccount')">${e.t("accounts.addNewAccount")}</button>
      </div>
    `;return`
      <!DOCTYPE html>
      <html lang="${e.getLocale()}" dir="${n?"rtl":"ltr"}">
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
          <div class="loading-text" id="loadingText">${e.t("common.loading")}</div>
        </div>

        <div class="header-actions">
          <h2>${e.t("accounts.title")}</h2>
          <div style="display:flex;align-items:center;gap:4px;">
            <button id="cancelRefreshBtn" class="btn-cancel-refresh" onclick="showCancelConfirm()" title="${e.t("accounts.cancelRefresh")}"><svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" style="margin-inline-end:4px;"><path d="M1.414 0L0 1.414l6.586 6.586L0 14.586 1.414 16l6.586-6.586L14.586 16 16 14.586l-6.586-6.586L16 1.414 14.586 0 8 6.586 1.414 0z"/></svg> ${e.t("accounts.cancelRefresh")}</button>
            <button id="refreshBtn" class="btn-icon" onclick="handleRefresh()" title="${e.t("commands.refreshBalances.title")}"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M13.6 2.318A7.447 7.447 0 008 0C3.589 0 0 3.589 0 8s3.589 8 8 8a7.447 7.447 0 005.6-2.318l-.707-.707A6.452 6.452 0 018 15c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.772 0 3.391.662 4.629 1.753l-1.343 1.344L16 5V0l-1.693 1.611-.707.707z"/></svg></button>
            <button id="addBtn" class="btn-icon" onclick="sendMessage('addAccount')" title="${e.t("commands.addAccount.title")}"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M14 7H9V2H7v5H2v2h5v5h2V9h5V7z"/></svg></button>
            <div class="menu-wrapper">
              <button class="btn-icon" onclick="toggleMenu(event)" title="${e.t("accounts.more")}" id="menuBtn"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg></button>
              <div class="dropdown-menu" id="dropdownMenu">
                <button class="dropdown-item" onclick="handleMenuAction('export')" ${i.length===0?"disabled":""}>
                  <span class="dropdown-icon"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8.5 2.5l3.5 3.5-1.5 1.5L8.5 5.5v7h-1v-7L5.5 7.5 4 6l4-3.5zM14 14v1H2v-1h12z"/></svg></span> ${e.t("accounts.exportAccounts")}
                </button>
                <button class="dropdown-item" onclick="handleMenuAction('import')">
                  <span class="dropdown-icon"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8.5 10.5l3.5-3.5-1.5-1.5L8.5 7.5v-7h-1v7L5.5 5.5 4 7l4 3.5zM14 14v1H2v-1h12z"/></svg></span> ${e.t("accounts.importAccounts")}
                </button>
                <div style="border-top: 1px solid var(--vscode-menu-separatorBackground); margin: 4px 0;"></div>
                <button class="dropdown-item" onclick="handleMenuAction('settings')">
                  <span class="dropdown-icon"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M15.5 8l-1.5 1.5v1l1 1.5-1.5 1.5-1.5-1h-1L9.5 14h-3l-1.5-1.5h-1l-1.5 1-1.5-1.5 1-1.5v-1L.5 8l1.5-1.5v-1l-1-1.5 1.5-1.5 1.5 1h1L6.5 2h3l1.5 1.5h1l1.5-1 1.5 1.5-1 1.5v1L15.5 8zM8 11c1.65 0 3-1.35 3-3s-1.35-3-3-3-3 1.35-3 3 1.35 3 3 3z"/></svg></span> ${e.t("accounts.settings")}
                </button>
              </div>
            </div>
          </div>
        </div>

        ${i.length>0?`
        <div class="search-container" id="searchContainer">
          <input type="text" id="searchInput" class="search-input" placeholder="${e.t("accounts.searchPlaceholder")}" autocomplete="off" />
          <button class="search-clear-btn" id="searchClearBtn" onclick="clearSearch()">\uFFFD?/button>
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
          ${k}
          <!-- Search No Results -->
          <div id="searchNoResults" class="search-no-results">
            <div class="search-no-results-icon"><svg width="32" height="32" viewBox="0 0 16 16" fill="currentColor"><path d="M11.854 10.39l4.146 4.147-.707.707-4.147-4.146a6.5 6.5 0 1 1 .708-.708zM6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z"/></svg></div>
            <p>${e.t("accounts.noSearchResults")}</p>
          </div>
        </div>

        <!-- Cancel Confirmation Dialog -->
        <div id="cancelConfirmOverlay" class="cancel-confirm-overlay">
          <div class="cancel-confirm-box">
            <h4>${e.t("accounts.confirmCancelTitle")}</h4>
            <p>${e.t("accounts.confirmCancelMessage")}</p>
            <div class="cancel-confirm-actions">
              <button class="btn btn-danger" onclick="confirmCancel()">${e.t("accounts.confirmCancelYes")}</button>
              <button class="btn btn-primary" onclick="dismissCancelConfirm()">${e.t("accounts.confirmCancelNo")}</button>
            </div>
          </div>
        </div>

        <!-- Settings Modal -->
        <div id="settingsModal" class="modal-overlay" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:1000; align-items:center; justify-content:center;">
          <div class="modal-content" style="background:var(--vscode-editor-background); border:1px solid var(--vscode-widget-border); border-radius:8px; width:90%; max-width:400px; padding:20px; box-shadow:0 4px 12px rgba(0,0,0,0.2); max-height:90vh; overflow-y:auto;">
            <h3 style="margin-top:0; margin-bottom:16px;">${e.t("accounts.settings")}</h3>
            
            <div style="margin-bottom: 16px;">
              <label for="languageSelect" style="display:block; margin-bottom:8px; font-weight:bold;">${e.t("webview.language")}</label>
              <select id="languageSelect" style="width:100%; padding:8px; background:var(--vscode-dropdown-background); color:var(--vscode-dropdown-foreground); border:1px solid var(--vscode-dropdown-border); border-radius:4px;">
                <option value="auto" ${o==="auto"?"selected":""}>${e.t("webview.languageAuto")}</option>
                <option value="en" ${o==="en"?"selected":""}>English</option>
                <option value="zh-CN" ${o==="zh-CN"?"selected":""}>\u7B80\u4F53\u4E2D\uFFFD?/option>
              </select>
            </div>

            <div style="margin-bottom: 16px;">
              <label for="preferredModelSelect" style="display:block; margin-bottom:8px; font-weight:bold;">${e.t("webview.preferredModelSort")}</label>
              <select id="preferredModelSelect" style="width:100%; padding:8px; background:var(--vscode-dropdown-background); color:var(--vscode-dropdown-foreground); border:1px solid var(--vscode-dropdown-border); border-radius:4px;">
                <option value="">${e.t("webview.noSelectionDefault")}</option>
                <!-- Options populated by JS -->
              </select>
              <p style="font-size:0.85em; opacity:0.7; margin-top:8px;" id="settingsHelpText">
                ${e.t("webview.sortExplanation")}
              </p>
            </div>

            <div style="border-top: 1px solid var(--border-color); padding-top: 16px; margin-bottom: 16px;">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
                <label for="autoRefreshToggle" style="font-weight:bold; cursor:pointer;">${e.t("webview.autoRefreshLabel")}</label>
                <label style="position:relative; display:inline-block; width:40px; height:22px; cursor:pointer;">
                  <input type="checkbox" id="autoRefreshToggle" ${r?"checked":""} onchange="onAutoRefreshToggle()" style="opacity:0; width:0; height:0;">
                  <span id="autoRefreshTrack" style="position:absolute; inset:0; background:${r?"#4caf50":"var(--glass-border)"}; border-radius:11px; transition:background 0.3s, box-shadow 0.3s; ${r?"box-shadow:0 0 6px rgba(76,175,80,0.4);":""}"></span>
                  <span id="autoRefreshSlider" style="position:absolute; top:2px; ${n?"right":"left"}:2px; width:18px; height:18px; background:var(--text-primary); border-radius:50%; transition:0.3s; ${r?n?"right:20px":"left:20px":""}"></span>
                </label>
              </div>
              <p style="font-size:0.82em; opacity:0.65; margin:0 0 12px 0;">${e.t("webview.autoRefreshDescription")}</p>

              <div id="refreshIntervalGroup" style="${r?"":"opacity:0.4; pointer-events:none;"}">
                <label for="refreshIntervalSelect" style="display:block; margin-bottom:6px; font-weight:bold; font-size:0.9em;">${e.t("webview.refreshIntervalLabel")}</label>
                <select id="refreshIntervalSelect" style="width:100%; padding:8px; background:var(--vscode-dropdown-background); color:var(--vscode-dropdown-foreground); border:1px solid var(--vscode-dropdown-border); border-radius:4px;">
                  <option value="0" ${a===0?"selected":""}>${e.t("webview.intervalImmediate")}</option>
                  <option value="5" ${a===5?"selected":""}>${e.t("webview.interval5Min")}</option>
                  <option value="15" ${a===15?"selected":""}>${e.t("webview.interval15Min")}</option>
                  <option value="30" ${a===30?"selected":""}>${e.t("webview.interval30Min")}</option>
                  <option value="60" ${a===60?"selected":""}>${e.t("webview.interval1Hour")}</option>
                  <option value="1440" ${a===1440?"selected":""}>${e.t("webview.interval1Day")}</option>
                </select>
                <p style="font-size:0.82em; opacity:0.65; margin:6px 0 0 0;">${e.t("webview.refreshIntervalDescription")}</p>
              </div>
            </div>

            <!-- Immediate Mode Confirmation Dialog -->
            <div id="immediateConfirmOverlay" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:2000; align-items:center; justify-content:center;">
              <div style="background:var(--vscode-editor-background); border:1px solid var(--vscode-widget-border); border-radius:10px; width:85%; max-width:360px; padding:20px; box-shadow:0 8px 24px rgba(0,0,0,0.3); text-align:center;">
                <h4 style="margin:0 0 12px 0; color:var(--warning-color); font-size:1em;">${e.t("webview.immediateConfirmTitle")}</h4>
                <p style="font-size:0.85em; opacity:0.8; line-height:1.5; margin:0 0 16px 0;">${e.t("webview.immediateConfirmMessage")}</p>
                <div style="display:flex; justify-content:center; gap:10px;">
                  <button class="btn" style="background:var(--vscode-button-secondaryBackground); color:var(--vscode-button-secondaryForeground);" onclick="cancelImmediateMode()">${e.t("webview.immediateConfirmCancel")}</button>
                  <button class="btn" style="background:var(--warning-color); color:#000; font-weight:600;" onclick="confirmImmediateMode()">${e.t("webview.immediateConfirmYes")}</button>
                </div>
              </div>
            </div>

            <div style="display:flex; justify-content:flex-end; gap:8px;">
              <button class="btn" style="background:var(--vscode-button-secondaryBackground); color:var(--vscode-button-secondaryForeground);" onclick="closeSettings()">${e.t("common.cancel")}</button>
              <button class="btn btn-primary" onclick="saveSettings()">${e.t("common.save")}</button>
            </div>
          </div>
        </div>

        <script>
          const availableModelKeys = ${JSON.stringify(g)};
          const currentPreferredModel = ${JSON.stringify(y)};
          const hasAccounts = ${i.length>0};
          const currentAutoRefresh = ${r};
          const currentRefreshInterval = ${a};
          const isRtlDir = ${n};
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

          function handleSwitchAccount(btn, email) {
            if (btn.disabled) return;
            btn.disabled = true;
            const originalText = btn.innerText;
            btn.innerText = '${e.t("webview.activating")}';
            btn.style.opacity = '0.7';
            btn.style.cursor = 'not-allowed';
            btn.dataset.originalText = originalText;
            
            sendMessage('switchAccount', email);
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
                '<span style="font-size:0.85rem;color:var(--text-secondary);">${e.t("accounts.cancellingRefresh")}</span>' +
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
             } else if (message.command === 'accountSwitchCancelled') {
                const btn = document.querySelector('button[onclick*="\\'' + message.email + '\\'"]');
                if (btn) {
                   btn.disabled = false;
                   btn.innerText = btn.dataset.originalText || '${e.t("accounts.activate")}';
                 }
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
            select.innerHTML = '<option value="">${e.t("webview.noSelectionDefault")}</option>';
            
            if (!hasAccounts || availableModelKeys.length === 0) {
              select.disabled = true;
              helpText.innerText = "${e.t("webview.loginRequired")}";
              helpText.style.color = "var(--vscode-errorForeground)";
            } else {
              select.disabled = false;
              helpText.innerText = "${e.t("webview.sortExplanation")}";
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
            
            if (emailEl) emailEl.innerHTML = '<span class="refresh-label">${e.t("accounts.refreshingAccount")}: </span>' + email;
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
                toast.textContent = '${e.t("accounts.refreshSuccess")}';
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
    `}extractFilteredModelKeys(t){if(!t)return[];let e=[];for(let[i,s]of Object.entries(t)){if(!i)continue;let u=i.toLowerCase(),c,g;if(typeof s=="object"&&s!==null&&"value"in s)c=s.value,g=s.resetTime;else continue;e.push({key:i,lowerKey:u,value:c,resetTime:g})}let o=e.filter(i=>!i.lowerKey.startsWith("chat")&&!i.lowerKey.startsWith("tap")&&!i.lowerKey.startsWith("tab")).filter(i=>!i.lowerKey.includes("gemini-2.5")),r=new Map;for(let i of o){let s=i.lowerKey.replace(/-(?:low|high)$/,"");r.has(s)||r.set(s,{key:s,value:i.value,resetTime:i.resetTime})}let a=new Map;for(let[i,s]of r)i.match(/[-_\s]?lite$/i)||a.set(i,s);return Array.from(a.values()).map(i=>i.key)}findNewestClaudeKey(t){let e=t.filter(n=>n.toLowerCase().includes("claude"));if(e.length!==0)return e.sort((n,o)=>{let r=n.match(/\d+(?:-\d+)*/),a=o.match(/\d+(?:-\d+)*/);return!r&&!a?n.localeCompare(o):r?a?a[0].localeCompare(r[0]):-1:1})[0]}getModelBalanceValue(t,e){if(!t)return-1;let n=e.toLowerCase();for(let[r,a]of Object.entries(t)){if(!r)continue;let i=r.toLowerCase();if(i===n||i.replace(/-(?:low|high)$/,"")===n)return typeof a=="object"&&a!==null&&"value"in a?a.value:-1}let o=n.match(/^claude-(.+)-all$/);if(o){let r=o[1];for(let[a,i]of Object.entries(t)){if(!a||!a.toLowerCase().includes("claude"))continue;let u=a.toLowerCase().match(/claude-(?:[a-z]+-)?(\d+(?:-\d+)*)(?:-[a-z]+)*/i);if(u&&u[1]===r)return typeof i=="object"&&i!==null&&"value"in i?i.value:-1}}return-1}};function vt(d){let t=l.getInstance();t.info("AG Multi is activating...");let e=U.getInstance();e.initialize(d);let n=v.getInstance(),o=()=>{let a=e.getLanguage();a==="auto"&&(I.env.language.toLowerCase().startsWith("zh")?a="zh-CN":a="en"),n.setLocale(a),t.info(`Language set to: ${a} (configured: ${e.getLanguage()})`)};o();let r=yt(d,n);d.subscriptions.push(...r),d.subscriptions.push(I.workspace.onDidChangeConfiguration(a=>{a.affectsConfiguration("agMulti.language")&&o()})),t.info("AG Multi activated successfully.")}function wt(){l.getInstance().info("AG Multi deactivated.")}function yt(d,t){let e=new le,n=new ue,o=new pe(d),r=new fe(d),a=new ve(e,n,o,r),i=[],s=new we(o,a);i.push(s);let u=new ae(d.extensionUri,o,a);return i.push(I.window.registerWebviewViewProvider(ae.viewType,u)),i.push(a.onAccountsChanged(()=>{s.update()})),i.push(I.commands.registerCommand("ag-multi.openPanel",()=>{I.commands.executeCommand("ag-multi.accountsView.focus")})),i.push(I.commands.registerCommand("ag-multi.addAccount",async()=>{await a.addAccountWorkflow()})),i.push(I.commands.registerCommand("ag-multi.switchAccount",async()=>{let c=await o.getAccountSummaries();if(c.length===0){I.window.showWarningMessage(t.t("extension.noAccountsToSwitch"));return}let p=(await a.getActiveAntigravityEmail())?.toLowerCase()??null,h=c.map(w=>{let k=p!==null&&w.email.toLowerCase()===p,f="?";return w.balances&&Object.keys(w.balances).length>0&&(f=Object.values(w.balances).join("/")),{label:`${k?"\u2705 ":""}${w.displayName}`,description:`${f} Credits`,email:w.email}}),y=await I.window.showQuickPick(h,{placeHolder:t.t("extension.selectAccountToSwitch")});y&&await a.switchAccountWorkflow(y.email)})),i.push(I.commands.registerCommand("ag-multi.refreshBalances",async()=>{await a.refreshBalancesWorkflow(!0)})),i.push(I.commands.registerCommand("ag-multi.setLanguage",async()=>{let c=[{label:t.t("webview.languageAuto"),description:"auto"},...t.getAvailableLocales().map(p=>({label:p.name,description:p.code}))],g=await I.window.showQuickPick(c,{placeHolder:t.t("commands.setLanguage.placeholder")});g&&(await I.workspace.getConfiguration("agMulti").update("language",g.description,I.ConfigurationTarget.Global),I.commands.executeCommand("ag-multi.openPanel"))})),i}0&&(module.exports={activate,deactivate});
