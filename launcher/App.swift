import AppKit
import WebKit
class Launcher:NSObject,NSApplicationDelegate,WKNavigationDelegate {
 let window=NSWindow(contentRect:NSRect(x:0,y:0,width:1160,height:760),styleMask:[.titled,.closable,.resizable,.miniaturizable],backing:.buffered,defer:false)
 let web=WKWebView()
 let local=URL(string:"http://127.0.0.1:4173/launcher/")!
 func applicationDidFinishLaunching(_ n:Notification){
 window.title="ASOSH Launcher · 0.1 Alpha"
 window.minSize=NSSize(width:440,height:540);window.center()
 web.navigationDelegate=self
 window.contentView=web;window.makeKeyAndOrderFront(nil)
 let menu=NSMenu(),item=NSMenuItem(),sub=NSMenu()
 menu.addItem(item);item.submenu=sub
 sub.addItem(withTitle:"Обновить",action:#selector(refresh),keyEquivalent:"r").target=self
 sub.addItem(withTitle:"Закрыть",action:#selector(NSApplication.terminate(_:)),keyEquivalent:"q")
 let edit=NSMenuItem();menu.addItem(edit);edit.submenu=NSMenu()
 for (label,action,key) in [("Копировать","copy:","c"),("Вставить","paste:","v"),("Выделить всё","selectAll:","a")]{edit.submenu?.addItem(withTitle:label,action:Selector(action),keyEquivalent:key)}
 edit.submenu?.title="Правка"
 NSApp.mainMenu=menu;NSApp.activate(ignoringOtherApps:true);refresh()
 }
 @objc func refresh(){let dir=Bundle.main.resourceURL!.appendingPathComponent("web");web.loadFileURL(dir.appendingPathComponent("index.html"),allowingReadAccessTo:dir)}
 func webView(_ view:WKWebView,didFailProvisionalNavigation navigation:WKNavigation!,withError error:Error){
 if (error as NSError).code == NSURLErrorCancelled{return}
 let dir=Bundle.main.resourceURL!.appendingPathComponent("web")
 if view.url?.isFileURL != true {view.loadFileURL(dir.appendingPathComponent("index.html"),allowingReadAccessTo:dir)}
 }
 func webView(_ webView:WKWebView,decidePolicyFor action:WKNavigationAction,decisionHandler:@escaping(WKNavigationActionPolicy)->Void){
 guard let url=action.request.url else{decisionHandler(.cancel);return}
 if url.isFileURL{decisionHandler(.allow);return}
 if url.scheme=="https" && url.host=="kafeevbogdan347-ui.github.io"{NSWorkspace.shared.open(url)}
 decisionHandler(.cancel)
 }
 func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool{true}
}
let app=NSApplication.shared
let delegate=Launcher()
app.delegate=delegate;app.setActivationPolicy(.regular);app.run()
