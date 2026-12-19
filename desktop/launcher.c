#include <gtk/gtk.h>
#include <webkit2/webkit2.h>
#include <stdlib.h>
#include <string.h>
static void checked(GObject* view,GAsyncResult* r,gpointer data){
 JSCValue* value=webkit_web_view_evaluate_javascript_finish(WEBKIT_WEB_VIEW(view),r,NULL);
 exit(value && jsc_value_to_int32(value)==13 ? 0:2);
}
static void loaded(WebKitWebView* v,WebKitLoadEvent event,gpointer data){
 if(event==WEBKIT_LOAD_FINISHED)
 webkit_web_view_evaluate_javascript(v,"document.querySelectorAll('aside a').length",-1,NULL,NULL,NULL,checked,NULL);
}
static gboolean allow(WebKitWebView* v,WebKitPolicyDecision* d,WebKitPolicyDecisionType t,gpointer data){
 if(t!=WEBKIT_POLICY_DECISION_TYPE_NAVIGATION_ACTION && t!=WEBKIT_POLICY_DECISION_TYPE_NEW_WINDOW_ACTION)return FALSE;
 WebKitNavigationAction* action=webkit_navigation_policy_decision_get_navigation_action(WEBKIT_NAVIGATION_POLICY_DECISION(d));
 const char* url=webkit_uri_request_get_uri(webkit_navigation_action_get_request(action));
 if(g_str_has_prefix(url,"file:///usr/share/asosh-launcher/web/index.html"))return FALSE;
 if(webkit_navigation_action_is_user_gesture(action)&&!strcmp(url,"https://kafeevbogdan347-ui.github.io/asosh-timer-site/"))gtk_show_uri_on_window(NULL,url,GDK_CURRENT_TIME,NULL);
 webkit_policy_decision_ignore(d);return TRUE;
}
int main(int argc,char** argv){
 gtk_init(&argc,&argv);
 GtkWidget* w=gtk_window_new(GTK_WINDOW_TOPLEVEL);
 gtk_window_set_title(GTK_WINDOW(w),"ASOSH Launcher · 0.1 Alpha");
 gtk_window_set_default_size(GTK_WINDOW(w),1160,760);
 WebKitWebView* v=WEBKIT_WEB_VIEW(webkit_web_view_new());
 gtk_container_add(GTK_CONTAINER(w),GTK_WIDGET(v));
 g_signal_connect(w,"destroy",G_CALLBACK(gtk_main_quit),NULL);
 g_signal_connect(v,"decide-policy",G_CALLBACK(allow),NULL);
 if(argc==2&&!strcmp(argv[1],"--check"))g_signal_connect(v,"load-changed",G_CALLBACK(loaded),NULL);
 gtk_widget_show_all(w);webkit_web_view_load_uri(v,"file:///usr/share/asosh-launcher/web/index.html");
 gtk_main();return 0;
}
