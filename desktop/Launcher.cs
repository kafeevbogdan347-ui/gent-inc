using System;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Web.WebView2.Core;
class Launcher: Form {
 readonly WebView2 web=new WebView2();
 readonly bool smoke=Array.IndexOf(Environment.GetCommandLineArgs(),"--check")>=0;
 [STAThread] static void Main(){
  Application.EnableVisualStyles();
  Application.Run(new Launcher());
 }
 public Launcher(){
  Text="ASOSH Launcher · 0.1 Alpha";Width=1160;Height=800;
  web.Dock=DockStyle.Fill;Controls.Add(web);
  Shown+=Boot;
 }
 async void Boot(object sender,EventArgs e){
  try{
   string home=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Gent","Launcher");
   var env=await CoreWebView2Environment.CreateAsync(null,home);
   await web.EnsureCoreWebView2Async(env);
   var core=web.CoreWebView2;
   core.Settings.AreHostObjectsAllowed=false;
   core.Settings.IsWebMessageEnabled=false;
   core.SetVirtualHostNameToFolderMapping("launcher.invalid",Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"web"),CoreWebView2HostResourceAccessKind.Deny);
   core.NewWindowRequested+=(s,a)=>a.Handled=true;
   core.NavigationStarting+=(s,a)=>{
    if(a.Uri.StartsWith("https://launcher.invalid/",StringComparison.Ordinal))return;
    a.Cancel=true;
    if(a.IsUserInitiated&&a.Uri=="https://kafeevbogdan347-ui.github.io/asosh-timer-site/")System.Diagnostics.Process.Start(a.Uri);
   };
   core.NavigationCompleted+=async(s,a)=>{
    if(smoke){
     var n=await core.ExecuteScriptAsync("document.querySelectorAll('aside a').length");
     Environment.Exit(a.IsSuccess&&n=="13"?0:2);
    }
   };
   core.Navigate("https://launcher.invalid/index.html");
  }catch(Exception ex){
   if(smoke){Console.Error.WriteLine(ex.Message);Environment.Exit(1);}
   MessageBox.Show("Убедитесь, что установлен Microsoft Edge WebView2.\n"+ex.Message);Close();
  }
 }
}
